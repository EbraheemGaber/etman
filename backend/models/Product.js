const mongoose=require("mongoose")
const {Schema}=mongoose

const productSchema= new Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    cartonPrice:{
        type:Number,
        min:0,
        default:null
    },
    piecesPerCarton:{
        type:Number,
        min:1,
        validate:{
            validator:Number.isInteger,
            message:"Pieces per carton must be a whole number"
        },
        default:null
    },
    priceIsEstimate:{
        type:Boolean,
        default:false
    },
    discountPercentage: {
        type: Number,
        default: 0,
    },
    category:{
        type:Schema.Types.ObjectId,
        ref:"Category",
        required:true
    },
    brand:{
        type:Schema.Types.ObjectId,
        ref:"Brand"
    },
    stockQuantity:{
        type:Number,
        required:true
    },
    isUnlimitedStock:{
        type:Boolean,
        default:false
    },
    thumbnail:{
        type:String,
        required:true
    },
    images:{
        type:[String],
        required:true
    },
    isDeleted:{
        type:Boolean,
        default:false
    }
},{timestamps:true,versionKey:false})

module.exports=mongoose.model('Product',productSchema)