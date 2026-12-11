const limiter=require('express-rate-limit')


const rateLimit=limiter.rateLimit({
    windowMs:5*60*1000,
    limit:5,
    message:"too many request"
})

module.exports=rateLimit;