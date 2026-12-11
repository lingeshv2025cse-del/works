const mongoose=require('mongoose');
let userSchema=mongoose.Schema({
    name:
    {
        type:String,
        required:[true,"Nmae is Required"],
        minlength:[3,"atleast 3 characters is required"]
    },
    age:
    {
        type:Number,
        required:[true,"age is mandatory"]
    },
    email:
    {
        type:String,
        unique:[true,"email is already registered"],
        required:[true,"please enter the email id"]
    },
    password:
    {
        type:String,
        required:[true,"password is required"],
        minlength:[8,"min 8 character are required"]
    },
    height:
    {
        type:Number,
        required:[true,"height field is mandatory"]
    },
    weight:
    {
        type:Number,
        required:[true,"weight field is mandatory"]
    },
    role:
    {
        type:String,
        required:[true,"role field is mandatory"],
        enum:["user","admin"]
    }

},{timestamps:true})

let userModel=mongoose.model("users",userSchema)

module.exports=userModel;