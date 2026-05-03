import userModel from "../models/user.model.js";
import foodPartnerModel from "../models/food-partner.model.js";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

// async function userRegister(req,res){
//   const  {name,email,password} =req.body;

//     const isUserAlreadyExists = await userModel.findOne({
//         email
//     })
//     if(isUserAlreadyExists){
//         return res.status(400).json({msg:"User Already exist"})
//     }

//     const hashPassword = await bcrypt.hash(password,10);

//     const user = await userModel.create({
//         name,
//         email,
//         password:hashPassword
//     })

//     const token = jwt.sign({
//         id:user._id,
//     },process.env.JWT_SECRET)
//     res.cookie("Usertoken",token)
//     res.status(201).json({
//         msg:"successfull Creted Account",
//         user:{
//             id : user._id,
//             name:user.name,
//             email:user.email,
//             password:user.password
//         }
//     })
    
// }

// async function userLogin(req,res){
//     const {email,password}=req.body;
//     const user = await userModel.findOne({email} )
//     if(!user){
//         return  res.status(400).json({
//             msg:"email does not exist" })
//     }
//     const ispasswordValid = await bcrypt.compare(password,user.password);
//     if(!ispasswordValid){
//         return res.status(400).json({msg:"invalid passwaord!"})
//     }

//     // const token = jwt.sign({
//     //     id : user._id
//     // },process.env.JWT_SECRET)
//     const token = jwt.sign(
//   { id: user._id },
//   process.env.JWT_SECRET,
//   { expiresIn: "2m" }   // or "1d"
// );

//     // res.cookie("Usertoken",token)
//     res.cookie("token", token, {
//   httpOnly: true,
//   sameSite: "lax",
//   secure: false, // true in production (https)
// });

//     res.status(200).json({msg:"successfully logged in",
//         user:{
//             id: user._id,
//             email:user.email,
//             name : user.name
//         }
//     })
// }

// function userlogOut(req,res){
//     // res.Cookie("token")
// res.clearCookie("token", {
//   httpOnly: true,
//   sameSite: "lax",
//   secure: false,
// });

//     res.status(200).json({msg:"logout successfully"})
// }


// async function foodPartnerRegister(req,res){
//     const {name,email,password} = req.body;

//     const isEmailAlredyExists = await foodPartnerModel.findOne({
//         email
//     })
//     if(isEmailAlredyExists){
//         return res.status(400).json({
//             msg:"Email alredy exist"
//         })}

//     const hashPassword = await bcrypt.hash(password,10)

//     const newUser  = await foodPartnerModel.create({
//         name,
//         email,
//         password:hashPassword
//     })

//     // const token = jwt.sign({
//     //     id : newUser._id
//     // },process.env.JWT_SECRET)
//  const token = jwt.sign(
//   { id: newUser._id },
//   process.env.JWT_SECRET,
//   { expiresIn: "1m" }   // or "1d"
// );

//     // res.cookie("token",token)
//   res.cookie("token", token, {
//   httpOnly: true,
//   sameSite: "lax",
//   secure: false, // true in production (https)
// });

//     res.status(201).json({
//         msg:"successfully Created",
//         id : newUser._id,
//         name : newUser.name,
//         email:newUser.email,

//     })
    
// }


// async function foodPartnerLogin(req,res){

//     const {email,password} = req.body;

//     const user = await foodPartnerModel.findOne({
//         email
//     })

//     if(!user){
//         return res.status(400).json({msg:"Email is invalid"})
//     }

//     const ispassword = await bcrypt.compare(password,user.password)
//     if(!ispassword){
//         return res.status(400).json({msg:"Password is Invalid"})
//     }

//     const token = jwt.sign({
//         id : user._id,
//     },process.env.JWT_SECRET)
//     res.cookie("FoodPartnertoken",token);
//     res.status(200).json({
//         msg:"Successfully logged in.",
//         id : user._id,
//         name:user.name,
//         email:user.email

//     })
// }

// function foodPartnerLogout(req,res){
//     // res.Cookie("token")
// res.clearCookie("token", {
//   httpOnly: true,
//   sameSite: "lax",
//   secure: false,
// });

//     res.status(200).json({msg:"Logout Successfully"})
// }

// export default {userRegister,userLogin,userlogOut,foodPartnerRegister,foodPartnerLogin,foodPartnerLogout}








// async function userLogin(req,res){
//      const {email ,password} = req.body

//      const user = userModel.findOne({
//         email
//      })
//"c860c3f6d5fd2e08805489ed0f22bfd9"
//      if(!user){
//         return res.status(400).json({msg:"invalid Email or password "})
//      }

//      const ispasswordValid = await bcrypt.compare(password,user.password)

//      if(!ispasswordValid){
//         return res.status(400).json({msg:"invalid user or password"})
//      }

//     const token = jwt.sign({
//         id:user._id,

//     },"c860c3f6d5fd2e08805489ed0f22bfd9") 
    
//     res.cookie("token",token)
//     res.status(200).json({mes:"User Rigister Successfully",
//         user:{
//             _id :user._id,
//             email:user.email,
//            fullfullname:  user.fullfullname
//         }
//     })
// }



// async function userRegister(req, res) {
//   const { name, email, password } = req.body;

//   const isUserAlreadyExists = await userModel.findOne({ email });
//   if (isUserAlreadyExists) {
//     return res.status(400).json({ msg: "User already exists" });
//   }

//   const hashPassword = await bcrypt.hash(password, 10);

//   const user = await userModel.create({
//     name,
//     email,
//     password: hashPassword,
//   });

//   const token = jwt.sign(
//     { id: user._id },
//     process.env.JWT_SECRET,
//     { expiresIn: "2m" }
//   );

//   res.cookie("token", token, {
//     httpOnly: true,
//     sameSite: "lax",
//     secure: false,
//   });

//   res.status(201).json({
//     msg: "Account created successfully",
//     user: {
//       id: user._id,
//       name: user.name,
//       email: user.email,
//     },
//   });
// }
// async function userLogin(req, res) {
//   const { email, password } = req.body;

//   const user = await userModel.findOne({ email });
//   if (!user) {
//     return res.status(400).json({ msg: "Email does not exist" });
//   }

//   const isPasswordValid = await bcrypt.compare(password, user.password);
//   if (!isPasswordValid) {
//     return res.status(400).json({ msg: "Invalid password" });
//   }

//   const token = jwt.sign(
//     { id: user._id },
//     process.env.JWT_SECRET,
//     { expiresIn: "2m" }
//   );

//   res.cookie("token", token, {
//     httpOnly: true,
//     sameSite: "lax",
//     secure: false,
//   });

//   res.status(200).json({
//     msg: "Logged in successfully",
//     user: {
//       id: user._id,
//       email: user.email,
//       name: user.name,
//     },
//   });
// }


// function userlogOut(req, res) {
//   res.clearCookie("token");
//   res.status(200).json({ msg: "Logout successfully" });
// }

// async function foodPartnerRegister(req, res) {
//   const { name, email, password } = req.body;

//   const isEmailExists = await foodPartnerModel.findOne({ email });
//   if (isEmailExists) {
//     return res.status(400).json({ msg: "Email already exists" });
//   }

//   const hashPassword = await bcrypt.hash(password, 10);

//   const newUser = await foodPartnerModel.create({
//     name,
//     email,
//     password: hashPassword,
//   });

//   const token = jwt.sign(
//     { id: newUser._id },
//     process.env.JWT_SECRET,
//     { expiresIn: "1m" }
//   );

//   res.cookie("token", token, {
//     httpOnly: true,
//     sameSite: "lax",
//     secure: false,
//   });

//   res.status(201).json({
//     msg: "Food partner registered successfully",
//     id: newUser._id,
//     name: newUser.name,
//     email: newUser.email,
//   });
// }

//async function foodPartnerLogin(req, res) {
//   const { email, password } = req.body;

//   const user = await foodPartnerModel.findOne({ email });
//   if (!user) {
//     return res.status(400).json({ msg: "Invalid email" });
//   }

//   const isPasswordValid = await bcrypt.compare(password, user.password);
//   if (!isPasswordValid) {
//     return res.status(400).json({ msg: "Invalid password" });
//   }

//   const token = jwt.sign(
//     { id: user._id },
//     process.env.JWT_SECRET,
//     { expiresIn: "1m" }
//   );

//   res.cookie("token", token, {
//     httpOnly: true,
//     sameSite: "lax",
//     secure: false,
//   });

//   res.status(200).json({
//     msg: "Logged in successfully",
//     id: user._id,
//     name: user.name,
//     email: user.email,
//   });
// }

//function foodPartnerLogout(req, res) {
//   res.clearCookie("token");
//   res.status(200).json({ msg: "Logout successfully" });
//}
// export default {userRegister,userLogin,userlogOut,foodPartnerRegister,foodPartnerLogin,foodPartnerLogout}

// new code:
async function userRegister(req, res) {
  const { name, email, password } = req.body;

  const isemail = await userModel.findOne({ email });
  if (isemail) {
    return res.status(400).json({ msg: "User already exists" });
  }

  const hashPassword = await bcrypt.hash(password, 10);

  const user = await userModel.create({
    name,
    email,
    password: hashPassword
  });

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET
  );

  res.cookie("token", token);

  res.status(201).json({
    msg: "New User Created successfully.",
    user: {
      id: user._id,
      name: user.name,
      email: user.email
    }
  });
}


async function userLogin(req,res) {
    const {email,password}=req.body;
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({msg:"User not found!"})
    } 
const isPasswordValid = await bcrypt.compare(password,user.password)
if(!isPasswordValid){
    return res.status(400).send({msg:"Password incorrect!"})
}
const token = jwt.sign({
    id:user._id
},process.env.JWT_SECRET,{})

res.cookie("token",token)
res.status(200).json({msg:"logged in successfully",user:{
    id:user._id,
    name:user.name,
    email:user.email
}})
}

async function userlogOut(req,res) {
    res.clearCookie("token")
    res.status(200).json({msg:"User logOut successfully!"})
}

async function foodPartnerRegister(req,res) {
    const {name,email,password}=req.body
    const isemail = await foodPartnerModel.findOne({email})
    if(isemail){
        return res.status(400).json({msg:"You are alredy logged in.."})
    }
     const hashPassword = await bcrypt.hash(password,10)
    const newUser = await foodPartnerModel.create({
        name,email,password:hashPassword
    })

const token = jwt.sign({
    id:newUser._id
},process.env.JWT_SECRET,{})

res.cookie("token",token)
res.status(201).json({msg:"Successfully Created Account..",newUser:{
    id : newUser._id,
    name:newUser.name,
    email:newUser.email
}})

}

async function foodPartnerLogin(req,res){
    const {email,password}=req.body;

    const newUser = await foodPartnerModel.findOne({email})
    if(!newUser){
        return res.status(400).json({msg:"Email is not found"})
    }

    const ispasswordValid = await bcrypt.compare(password,newUser.password)
    if(!ispasswordValid){
        return res.status(400).json({msg:"Password incorrect"})
    }

    const token = jwt.sign({
        id:newUser._id
    },process.env.JWT_SECRET,{})
    res.cookie("token",token
 
)
    res.status(200).json({msg:"logged in successfully",newuser:{
        id:newUser._id,
        email:newUser.email
    }})
}

async function foodPartnerLogout(req, res) {
  res.clearCookie("token");

  return res.status(200).json({
    msg: "foodPartner logOut successfully!",
  });
}




export default {userRegister,userLogin,userlogOut,foodPartnerRegister,foodPartnerLogin,foodPartnerLogout}