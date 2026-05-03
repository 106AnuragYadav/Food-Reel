import mongoose from "mongoose";

const likemodel = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"userModel",
        required:true
    },
    food:{
          type:mongoose.Schema.Types.ObjectId,
          ref:"foodmodel",
          required:true
    },

},
{
    timestamps:true
}
)

const like = mongoose.model("like",likemodel)

export default like