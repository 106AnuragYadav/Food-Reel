import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type: String,
        required:true,
        unique:true
    },
    password:{
        type : String
    },
    photo:{
        type:String,
        default:null
    },
    bio:{
        type:String,
        default:''
    },
    about:{
        type:String,
        default:''
    },
    likecounter:{
        type:Number,
        default:0
    }


},
{
    timestamps:true
}

)

const userModel = mongoose.model("userModel",userSchema);

export default userModel