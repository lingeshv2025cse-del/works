const express=require('express')
const router=express.Router()
const rateLimit=require("../middlewares/rate-Limiter")

const {Login,Register}=require('../controllers/userControllers')


router.post("/login",rateLimit,Login)
router.post("/register",rateLimit,Register)
module.exports=router;