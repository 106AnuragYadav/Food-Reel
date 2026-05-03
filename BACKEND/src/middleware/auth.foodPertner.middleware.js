import foodPartnerModel from "../models/food-partner.model.js";
import userModel from "../models/user.model.js";
import jwt from 'jsonwebtoken';
// async function authfoodPartnermiddleware(req,res,next) {
    

//     const token = req.cookies.token;
    
//     if(!token){
//         return res.status(401).json({
//             msg:"please login first"
//         })
      
//     }
//     try {
        
//         const decode = jwt.verify(token,process.env.JWT_SECRET)

//         const foodPartner = await foodPartnerModel.findById(decode.id)
//     //      if (!foodPartner) {
//     //   res.clearCookie("token");
//     //   return res.status(401).json({ msg: "User no longer exists" });
//     // }

//         req.foodPartner = foodPartner
//         next()

//     } catch (error) {
//         res.status(401).json({
//             msg:"Unauthrized acsess"
//         })
        
//     }


// } 

// async function authUserMiddleware(req, res, next) {
//   const token = req.cookies.token;
  

//   if (!token) {
//     return res.status(401).json({ msg: "Please login first" });
//   }

//   try {
//     const decode = jwt.verify(token, process.env.JWT_SECRET);

//      const user = await userModel.findById(decode.id);
//     //   if (!user) {
//     //   res.clearCookie("token");
//     //   return res.status(401).json({ msg: "User no longer exists" });
//     // }
//     req.user = user;
//     next();
//   } catch (error) {
//     return res.status(401).json({ msg: "Unauthorized access" });
//   }
// }

async function authfoodPartnermiddleware(req,res,next) {
    const token = req.cookies.token
  
    if(!token){
        return res.status(401).json({msg:"pls login first!"})
    }
    try {
    const decode = jwt.verify(token,process.env.JWT_SECRET) 

    const foodPartner = await foodPartnerModel.findById(decode.id)
   
    req.foodPartner = foodPartner
    next()

    } catch (error) {
        return res.status(401).json({msg:"Unauthorized acess"})
    }
}
async function authUserMiddleware(req,res,next) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json("pls login First!..")
    }
    // console.log("token",req.cookies.token)
    try {
        const decode = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decode.id)
        if(!user){
            res.clearCookie("token")
             return res.status(401).json({msg:"no longer user exist"})
        }
        req.user=user
        next( )
    } catch (error) {
        return res.status(401).json({msg:"An Unauthorized Acess.!"})
    }
}

export default{ authfoodPartnermiddleware,authUserMiddleware}