const trackModel=require('../models/TrackSchema')


const addFoodTrack=async(req,res)=>
{
    let userdata=req.body;
    try{
        let data= await trackModel.create(userdata);
        res.status(201).send({"message":"Food item added to your track"})
    }
    catch(err){
        console.log(err);
    }
}

const myTrack=async(req,res)=>
{
    let id=req.params.id;
    try{
        let data= await trackModel.findOne({userId:id});
        res.status(200).send(data);
    }
    catch(err){
        console.log(err);
    }
}


const myTrackDate=async(req,res)=>{
    let id = req.params.id;
    let userdate = new Date(req.params.date);
    let stringDate=userdate.getDate()+"/"+(userdate.getMonth()+1)+"/"+userdate.getFullYear()
    
    try{
        let data = await trackModel.find({userId:id,date:stringDate}).populate('userId').populate('foodId');
        res.status(200).send(data);
    }catch(err){
        res.status(500).send({"message":"internal server error"});
    }
}

module.exports={myTrack,myTrackDate,addFoodTrack};