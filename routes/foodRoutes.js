const express=require('express')
const router=express.Router()

const {foods,search,addnewfood} =require('../controllers/foodControllers')

const {middleware,adminMiddleware}=require('../middlewares/Authmiddleware')

router.get("/foods",middleware,foods)
router.get("/foods/:name",middleware,search)
router.post("/addnewdish",middleware,adminMiddleware,addnewfood)

module.exports =router;