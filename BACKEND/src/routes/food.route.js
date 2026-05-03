import express from 'express'
import foodController from '../controller/food.controller.js'
import authfoodPartner from '../middleware/auth.foodPertner.middleware.js'
import multer from 'multer'
const router = express.Router()

const upload = multer({
    storage:multer.memoryStorage(),
})

router.post('/',authfoodPartner.authfoodPartnermiddleware , upload.single("video"),foodController.createFood)
router.get('/',authfoodPartner.authfoodPartnermiddleware,foodController.getFood)



router.post('/like',authfoodPartner.authUserMiddleware,foodController.likeController)
router.post('/save',authfoodPartner.authUserMiddleware,foodController.saveController)

export default router   