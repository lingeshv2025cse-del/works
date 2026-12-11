const foodModel=require('../models/foodSchema')

const foods=async(req,res)=>{
    try{
        let data = await foodModel.find();
        res.status(200).send(data);
    }catch(err){
        console.log(err);
    }
}


const search=async(req,res)=>{
    let username = req.params.name;
    try{
        let data = await foodModel.find({name:{$regex:username,$options:'i'}});
        if(!data){
            res.status(404).send({"message":"Food item not found"});
        }else{
            res.status(200).send(data);
        }
    }catch(err){
        res.status(500).send({"message":"Internal server error"});
        console.log(err);
    }
}


const addnewfood=async(req,res)=>
{
    let userdata=req.body;
    try{
        let data= await foodModel.create(userdata);
        res.status(201).send({"message":"new dish added successfully"})

    }
    catch(err)
    {
        console.log(err)
    }
}

module.exports={foods,search,addnewfood}