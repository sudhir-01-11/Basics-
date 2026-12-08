import {User} from "./Models/user.js"
import jwt from 'jsonwebtoken'
import config from "./config/config.js"


export const register=async (req,res)=>{
      const {name,age,email}=req.body;

      if(!name || !age || !email){
        return res.status(401).json({
            message:"All fields are required"
        })
      }

      const ifuser=await User.findOne({email});
      if(ifuser){
        return res.status(401).json({
            message:"User already exits"
        })

      }

     const user =await User.create({
        name,
        age,
        email

      });

      const accessToken=jwt.sign(
      {
        _id:user._id
      },
      config.ACCESS_TOKEN_SECRET,
      {
        expiresIn:'15m'
      }
    );

    const refreshToken=jwt.sign(
      {
        _id:user._id
      },
      config.REFRESH_TOKEN_SECRET,
      {
        expiresIn:'7d'
      }
    );


    res.cookie('refreshToken', refreshToken, {
    httpOnly: true,  
    secure: process.env.NODE_ENV === 'production', 
    sameSite: 'strict', 
    maxAge: 7 * 24 * 60 * 60 * 1000, 
    path: '/api/refresh' 
  });

    return res.status(200).json({
        message:"User registered succesfully",
       userId: user._id,
        email:email,
        age:age,
        accessToken

    } 
)
};


