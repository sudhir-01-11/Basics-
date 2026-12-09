
import express from 'express'
import config from "./config/config.js"
import userRouter from "./routes/user.routes.js";
import cookieParser from 'cookie-parser';


const app=express();
app.use(express.json());
app.use(cookieParser());


app.use("/api/users", userRouter);




app.listen(config.PORT,()=>{
    console.log(`server is running at ${config.PORT}`);
})