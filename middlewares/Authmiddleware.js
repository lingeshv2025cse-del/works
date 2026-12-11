
const jwt = require('jsonwebtoken');



const middleware=(req,res,next)=>{
    let auth =req.headers.authorization;
    if(!auth)
    {
        res.status(401).send({"message":"unauthorized user"})
    }
    else
    {
        let token=auth.split(" ")[1];
        if(!token)
        {
            res.status(401).send({"message":"unauthorized user"})
        }
        else
        {
            jwt.verify(token,process.env.secret_key,(err,success)=>
            {
                if(success)
                {
                    req.user=success;
                    console.log(success);
                    next();
                }
                else
                {
                    res.status(401).send({"message":"invalid token"})
                }
            })
        }
    }
}


const adminMiddleware=(req,res,next)=>
{
    if(req.user.role!="admin")
    {
        res.status(401).send("only admins are allowed");
    }
    else{
        next();
    }
}

module.exports={middleware,adminMiddleware};

