require('dotenv').config();
const app=require('./app');
const connectDb = require('./config/db');


const startServer=async()=>
{
    try
    {
        await connectDb();
        const port=process.env.PORT||process.env.port||3000;
        app.listen(port,()=>
        {
            console.log(`server is running on port ${port}`)
        })
    }
    catch(err)
    {
        console.error("failed to connect with MongoDB",err);
        process.exitCode=1;
    }
}

startServer();