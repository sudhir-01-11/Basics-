
import express from 'express'
import config from "./config/config.js"


const app=express();
app.use(express.json());
app.use(cookieParser());

app.get('/api/welcome',(req,res)=>{
    res.send("hi i am sudhir welcome to my page please register");
});



app.listen(config.PORT,()=>{
    console.log(`server is running at ${config.PORT}`);
})