import mongoose from "mongoose";

const savemodel = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        reuired:true
    },
    food:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodmodel",
        required:true
    }
},
{
    timestamps:true
}
)

const save =  mongoose.model("save",savemodel)

export default save