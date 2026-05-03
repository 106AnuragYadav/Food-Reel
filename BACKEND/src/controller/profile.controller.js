import foodPartnerModel from '../models/food-partner.model.js'
import foodModel from '../models/food.model.js'


async function getProfile(req,res){
    const foodPartnerId = req.params.id
   console.log("foodPartnerIdfoodPartnerIdfoodPartnerId",foodPartnerId)
    let foodPartner = await foodPartnerModel.findById(foodPartnerId)
    
    const foodPartnerByfoodItem = await foodModel.find({foodPartner:foodPartnerId})
    if(!foodPartner){
        return res.status(404).json({msg:"User Not Found!"})
    }
    
//         const totalFoods = await foodModel.countDocuments({
//         foodPartner: foodPartnerId
//   })
    
    res.status(200).json({msg:"Successfully Found",foodPartner:foodPartner, foodItems:foodPartnerByfoodItem })
}



export default {getProfile }