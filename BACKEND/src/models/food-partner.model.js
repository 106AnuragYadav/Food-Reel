import mongoose from "mongoose";

const foodPartnerSchema = new mongoose.Schema({ 
    name:{
        type:String,
        required:true
        
    },
    email:{
         type:String,
         required:true,
         unique:true
    },
    password:{
      
        type : String
    },
    

},
{
    timestamps:true
}
)

const foodPartnerModel = mongoose.model("foodPartnerModel",foodPartnerSchema)

export default foodPartnerModel