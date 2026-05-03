import express from 'express'
import authFoodPertnerMiddleware from '../middleware/auth.foodPertner.middleware.js'
import profileController from '../controller/profile.controller.js'

const router =  express.Router()


router.get('/:id',authFoodPertnerMiddleware.authfoodPartnermiddleware,profileController.getProfile)
// router.put('/:id',authFoodPertnerMiddleware.authfoodPartnermiddleware,profileController.updateProfile)


export default router