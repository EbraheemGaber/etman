const Order = require("../models/Order");
const Product = require("../models/Product");
const mongoose = require("mongoose");

const SHIPPING=5.55
const TAXES=5

exports.create=async(req,res)=>{
    try {
        const {item,address,paymentMode}=req.body
        if(!Array.isArray(item) || item.length===0){
            return res.status(400).json({message:"Add at least one item to the order"})
        }
        if(!address){
            return res.status(400).json({message:"Shipping address is required"})
        }
        if(!["COD","UPI","CARD"].includes(paymentMode)){
            return res.status(400).json({message:"Invalid payment mode"})
        }

        const requestedByProduct=new Map()
        for(const cartItem of item){
            const productId=typeof cartItem?.product==="object"
                ?cartItem.product?._id
                :cartItem?.product
            const quantity=Number(cartItem?.quantity)
            const unit=cartItem?.unit==="carton"?"carton":"piece"
            if(!mongoose.isValidObjectId(productId) || !Number.isInteger(quantity) || quantity<1){
                return res.status(400).json({message:"Each order item must contain a valid product and quantity"})
            }
            const key=String(productId)
            const existing=requestedByProduct.get(key)||{quantity:0,unit}
            if(existing.unit!==unit){
                return res.status(400).json({message:"The same product cannot use two units in one order"})
            }
            existing.quantity+=quantity
            requestedByProduct.set(key,existing)
        }

        const products=await Product.find({_id:{$in:[...requestedByProduct.keys()]},isDeleted:false})
        if(products.length!==requestedByProduct.size){
            return res.status(400).json({message:"One or more products are unavailable"})
        }

        let subtotal=0
        const pieceRequirements=new Map()
        const sanitizedItems=[]
        for(const cartItem of item){
            const productId=typeof cartItem?.product==="object"
                ?cartItem.product?._id
                :cartItem?.product
            const product=products.find((candidate)=>String(candidate._id)===String(productId))
            const quantity=Number(cartItem.quantity)
            const unit=cartItem.unit==="carton"?"carton":"piece"

            if(unit==="carton"){
                if(
                    !Number.isFinite(product.cartonPrice)
                    || !Number.isInteger(product.piecesPerCarton)
                    || product.piecesPerCarton<1
                ){
                    return res.status(400).json({message:"Cartons are not available for this product"})
                }
            }

            const piecesPerUnit=unit==="carton"?product.piecesPerCarton:1
            const pieceRequirement=pieceRequirements.get(String(product._id))||0
            const nextRequirement=pieceRequirement+quantity*piecesPerUnit
            if(!product.isUnlimitedStock && nextRequirement>product.stockQuantity){
                return res.status(400).json({message:"One or more items exceed available stock"})
            }
            pieceRequirements.set(String(product._id),nextRequirement)

            const unitPrice=unit==="carton"?product.cartonPrice:product.price
            subtotal+=unitPrice*quantity
            sanitizedItems.push({
                product:{
                    _id:product._id,
                    title:product.title,
                    thumbnail:product.thumbnail,
                    price:product.price,
                    cartonPrice:product.cartonPrice,
                    piecesPerCarton:product.piecesPerCarton,
                    discountPercentage:product.discountPercentage,
                    stockQuantity:product.stockQuantity,
                    isUnlimitedStock:product.isUnlimitedStock
                },
                quantity,
                unit
            })
        }

        const total=Number((subtotal+SHIPPING+TAXES).toFixed(2))
        const created=new Order({user:req.user._id,item:sanitizedItems,address,paymentMode,total})
        await created.save()
        const orderWithUser=await created.populate("user","name email isAdmin isSalesperson")
        await Promise.all([...pieceRequirements].map(([productId,pieces])=>(
            Product.updateOne(
                {_id:productId,isUnlimitedStock:false},
                {$inc:{stockQuantity:-pieces}}
            )
        )))
        req.app.get('io')
            .to('admins')
            .to(`user:${req.user._id}`)
            .emit('order:created',{order:orderWithUser.toObject()})
        res.status(201).json(orderWithUser)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:'Error creating an order, please trying again later'})
    }
}

exports.getByUserId=async(req,res)=>{
    try {
        const {id}=req.params
        if(String(req.user._id)!==id){
            return res.status(403).json({message:"You can only access your own orders"})
        }
        const results=await Order.find({user:id}).sort({createdAt:-1,_id:-1})
        res.status(200).json(results)
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:'Error fetching orders, please trying again later'})
    }
}

exports.getAll = async (req, res) => {
    try {
        let skip=0
        let limit=0

        if(req.query.page && req.query.limit){
            const pageSize=req.query.limit
            const page=req.query.page
            skip=pageSize*(page-1)
            limit=pageSize
        }

        const totalDocs=await Order.find({}).countDocuments().exec()
        const results=await Order.find({})
            .populate("user","name email isAdmin isSalesperson")
            .sort({createdAt:-1,_id:-1})
            .skip(skip)
            .limit(limit)
            .exec()

        res.header("X-Total-Count",totalDocs)
        res.status(200).json(results)

    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Error fetching orders, please try again later'})
    }
};

exports.getStatistics = async (req, res) => {
    if (!req.user?.isAdmin) {
        return res.status(403).json({ message: "Admin access is required" });
    }

    try {
        const [monthlyResults, topProducts] = await Promise.all([
            Order.aggregate([
                {
                    $group: {
                        _id: {
                            $dateToString: {
                                format: "%Y-%m",
                                date: "$createdAt",
                                timezone: "UTC"
                            }
                        },
                        orders: { $sum: 1 },
                        revenue: {
                            $sum: {
                                $cond: [
                                    { $nin: ["$status", ["Cancelled", "Rejected"]] },
                                    { $ifNull: ["$total", 0] },
                                    0
                                ]
                            }
                        }
                    }
                },
                { $sort: { _id: 1 } }
            ]),
            Order.aggregate([
                { $match: { status: { $nin: ["Cancelled", "Rejected"] } } },
                { $unwind: "$item" },
                { $match: { "item.product.title": { $exists: true, $ne: null } } },
                {
                    $group: {
                        _id: {
                            $ifNull: ["$item.product._id", "$item.product.title"]
                        },
                        title: { $first: "$item.product.title" },
                        thumbnail: { $first: "$item.product.thumbnail" },
                        quantity: {
                            $sum: { $ifNull: ["$item.quantity", 1] }
                        }
                    }
                },
                { $sort: { quantity: -1, title: 1 } },
                { $limit: 5 }
            ])
        ]);

        const monthlyByKey = new Map(
            monthlyResults.map((month) => [month._id, month])
        );
        const firstMonth = monthlyResults.length
            ? new Date(`${monthlyResults[0]._id}-01T00:00:00.000Z`)
            : new Date();
        const currentMonth = new Date();
        const monthly = [];

        for (
            const date = new Date(Date.UTC(firstMonth.getUTCFullYear(), firstMonth.getUTCMonth(), 1));
            date <= Date.UTC(currentMonth.getUTCFullYear(), currentMonth.getUTCMonth(), 1);
            date.setUTCMonth(date.getUTCMonth() + 1)
        ) {
            const key = date.toISOString().slice(0, 7);
            const result = monthlyByKey.get(key);

            monthly.push({
                month: new Intl.DateTimeFormat("en-US", {
                    month: "short",
                    year: "numeric",
                    timeZone: "UTC"
                }).format(date),
                orders: result?.orders || 0,
                revenue: result?.revenue || 0
            });
        }

        res.status(200).json({
            monthly,
            topProducts: topProducts.map((product) => ({
                productId: product._id,
                title: product.title,
                thumbnail: product.thumbnail,
                quantity: product.quantity
            })),
            totals: {
                orders: monthlyResults.reduce((total, month) => total + month.orders, 0),
                revenue: monthlyResults.reduce((total, month) => total + month.revenue, 0)
            }
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Error fetching order statistics, please try again later" });
    }
};

exports.updateById=async(req,res)=>{
    try {
        const {id}=req.params
        const updated=await Order.findByIdAndUpdate(id,{$set:{status:req.body.status}},{new:true,runValidators:true})
        if(!updated){
            return res.status(404).json({message:"Order not found"})
        }
        await updated.populate("user","name email isAdmin isSalesperson")
        res.status(200).json(updated)
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Error updating order, please try again later'})
    }
}
