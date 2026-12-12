const mongoose=require("mongoose")
const {Schema}=mongoose

const cartSchema=new Schema({
    user:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    product:{
        type:Schema.Types.ObjectId,
        ref:"Product",
        required:true
    },
    quantity:{
        type:Number,
        default:1,
    },
    unit:{
        type:String,
        enum:["piece","carton"],
        default:"piece"
    }
},{versionKey:false})

module.exports=mongoose.model("Cart",cartSchema)