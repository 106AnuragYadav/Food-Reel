import foodModel from '../models/food.model.js'
import storageService from '../services/storage.service.js';
import likemodel from '../models/like.model.js';
import savemodel from '../models/save.model.js';


import { v4 as uuid } from 'uuid';


async function createFood(req, res) {
  // console.log(req.foodPartner)
  // console.log(req.body);
  // console.log(req.file)
  // res.send("successfuly created!")   
  const { name, description, video, } = req.body;
  console.log("fooodpartner id ",req.foodPartner.id)
  const fileUploadResult = await storageService.fileUpload(req.file.buffer, uuid())
  const foodItem = await foodModel.create({
    name,
    description,
    video: fileUploadResult.url,
    foodPartner: req.foodPartner._id

  })
 console.log("fooooooooodPartnerrrr", foodItem.foodPartner)
  res.status(201).json({
    message: "Food item created successfully",
    foodItem:
    {
      name: foodItem.name,
      description: foodItem.description,
      video: foodItem.video,
      foodPartner: foodItem.foodPartner
    },
    
  })
 
 
}


async function getFood(req, res) {

   const items = await foodModel.find({})
  if (!items) {
    return res.status(404).json({ msg: " items are not found!" })
  }
  res.status(200).json({
    msg: "fetching data successfully",
    items: items
  },


  )

}

// async function likeController(req, res) {
//   try {
//     const { foodId } = req.body;
//     const user = req.user;
//     console.log("user", user)
//     const alreadyLiked = await likemodel.findOne({
//       user: user._id,
//       food: foodId
//     })

//     const food = await foodModel.findById(foodId)
//     if (!food) {
//       return res.status(400).json({ msg: "food not found..!" })
//     }
//     console.log("food", food)
//     if (alreadyLiked) {
//       await likemodel.deleteOne({
//         user: user._id,
//         food: foodId
//       })

//       await foodModel.findByIdAndUpdate(foodId, {
//         $inc: { likecounter: -1 }
//       })

//       return res.status(200).json({ msg: "delete successfully.." })

//     }

//     const newlike = await likemodel.create({
//       user: user._id,
//       food: foodId
//     })
//     await foodModel.findByIdAndUpdate(foodId,
//       { $inc: { likecounter: 1 } },
      

//     )
//     return res.status(201).json({ msg: "liked succssfully..", newlike })
//   }
//   catch (error) {
//     return res.status(500).json({ err: "the errors are occred..", error })
//   }
// }



async function likeController(req, res) {
    const { foodId } = req.body;
    const user = req.user;

    const isAlreadyLiked = await likemodel.findOne({
        user: user._id,
        food: foodId
    })

    if (isAlreadyLiked) {
        await likemodel.deleteOne({
            user: user._id,
            food: foodId
        })

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { likecounter: -1 }
        })

        return res.status(200).json({
            message: "Food unliked successfully"
        })
    }

    const like = await likemodel.create({
        user: user._id,
        food: foodId
    })

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { likecounter: 1 }
    })

    res.status(201).json({
        message: "Food liked successfully",
        like
    })

}

// async function likeController(req,res){
//   const {foodId} = req.body;
//   const user = req. user

//   const IsAlreadyLiked = await likemodel.findOne({
//     user : user._id,
//     food : foodId 
//   })

//   if(IsAlreadyLiked){
//     await likemodel.deleteOne({
//       user: user._id,
//       food : foodId
//     })
//     await foodModel.findByIdAndUpdate(foodId,{
//       $inc: {likecounter: -1}
//     })
//     return res.status(200).json({msg:"unliked successfully"})
//   }
//   const like =await  likemodel.create({
//     user : user._id,
//     food : foodId
//   })
//   await foodModel.findByIdAndUpdate(foodId,{
//     $inc : {likecounter:1}
//   })
//    res.status(201).json({msg:"liked successfully"},like)
// }

async function saveController(req, res) {
  const { foodId } = req.body
  const user = req.user

  const alreadSave = await savemodel.findOne({
    user: user._id,
    food: foodId
  })

  if (alreadSave) {
    await savemodel.deleteOne({
      user: user._id,
      food: foodId
    })
    res.status(200).json({ msg: "Delete successfully" })
  }

  const newSave = await savemodel.create({
    user: user._id,
    food: foodId
  })
  res.status(201).json({ msg: "Save successfully", newSave: newSave })
}

export default { createFood, getFood, saveController, likeController }