import mongoose from "mongoose";



function connectDB(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("Database is connected.")
    })
    .catch((err)=>{
        console.log('please check your console',err)
    })
}

export default connectDB    