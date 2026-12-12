require("dotenv").config()
const mongoose=require("mongoose")
const catalog=require("../data/restaurant-catalog-estimates.json")
const Product=require("../models/Product")

const getPiecesPerCarton=(description,category)=>{
    if(typeof description!=="string"){
        return null
    }

    if(category==="أطباق فوم" && /وحدة البيع:\s*ألف/.test(description)){
        return 1000
    }

    if(!/وحدة البيع:\s*كرتونة/.test(description)){
        return null
    }

    const match=description.match(/محتوى العبوة:\s*([\d,]+)/)
    if(!match) return null

    const piecesPerCarton=Number(match[1].replace(/,/g,""))
    return Number.isInteger(piecesPerCarton) && piecesPerCarton>0
        ?piecesPerCarton
        :null
}

const hasValidCartonConfiguration=(product)=>{
    const cartonPrice=product?.cartonPrice
    const piecesPerCarton=Number(product?.piecesPerCarton)

    return cartonPrice!==null
        && cartonPrice!==undefined
        && cartonPrice!==""
        && Number.isFinite(Number(cartonPrice))
        && Number(cartonPrice)>=0
        && Number.isInteger(piecesPerCarton)
        && piecesPerCarton>0
}

const run=async()=>{
    const apply=process.argv.includes("--apply")
    await mongoose.connect(process.env.MONGO_URI)

    let matched=0
    let needsConfiguration=0
    let alreadyConfigured=0
    let updated=0
    let missing=0

    for(const entry of catalog){
        const piecesPerCarton=getPiecesPerCarton(entry.description,entry.category)
        const cartonPrice=Number(entry.price)
        if(!piecesPerCarton || !Number.isFinite(cartonPrice) || cartonPrice<0){
            missing++
            continue
        }

        const product=await Product.findOne({title:entry.title})
        if(!product){
            missing++
            continue
        }

        matched++
        if(hasValidCartonConfiguration(product)){
            alreadyConfigured++
            continue
        }

        needsConfiguration++
        if(apply){
            await Product.updateOne(
                {_id:product._id},
                {$set:{cartonPrice,piecesPerCarton}}
            )
            updated++
        }
    }

    console.log(JSON.stringify({
        mode:apply?"applied":"dry-run",
        catalogEntries:catalog.length,
        matched,
        needsConfiguration,
        alreadyConfigured,
        updated,
        missing
    },null,2))
    await mongoose.disconnect()
}

if(require.main===module){
    run().catch(async(error)=>{
        console.error(error.message)
        await mongoose.disconnect()
        process.exit(1)
    })
}

module.exports={getPiecesPerCarton}
