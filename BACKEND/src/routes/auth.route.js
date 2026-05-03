import express from 'express'
import authController from '../controller/auth.controller.js'

// user APIs
const router = express.Router()
router.post('/user/register', authController.userRegister)
router.post('/user/login', authController.userLogin)
router.get('/user/logout', authController.userlogOut)

// foodPartner API
router.post('/food-partner/register', authController.foodPartnerRegister)
router.post('/food-partner/login', authController.foodPartnerLogin)
router.get('/food-partner/logout', authController.foodPartnerLogout)



export default router   