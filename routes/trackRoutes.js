const express=require('express')
const router=express.Router()


const {middleware,adminMiddleware}=require('../middlewares/Authmiddleware')

const {myTrack,myTrackDate,addFoodTrack} =require('../controllers/trackControllers')

router.post("/addfoodTrack",middleware,addFoodTrack)
router.get("/mytrack/:id",middleware,myTrack)
router.get("/myTrack/:id/:date",middleware,myTrackDate)

module.exports =router