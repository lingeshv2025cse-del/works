const mongoose=require('mongoose')
let trackSchema=mongoose.Schema({
   userId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "users",
  required: true
},
    foodId:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"foods",
        required:[true,"foodId is mandatory"]
    },
    date:
    {
        type:String,
        default:new Date().toLocaleDateString()
    },
    quantity:
    {
        type:Number,
        required:[true,"quantity is mandatory"]
    }

},{timestamps:true})

let trackModel= mongoose.model("tracks",trackSchema)

module.exports=trackModel;