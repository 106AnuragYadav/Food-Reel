import mongoose from "mongoose";


 const foodSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    video:{
        type:String,
        required:true
    },
    description:{
        type:String,
    
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel"

    },
    likecounter:{
        type:Number,
        default:0
    },
    savecounter:{
        type:Number,
        default:0
    }
})

const foodModel = mongoose.model("foodmodel",foodSchema)
export default foodModel