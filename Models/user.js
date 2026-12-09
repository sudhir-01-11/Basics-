import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:{
        type:"string",
        required:true,
        trim:true

    },
    age:{
        type:"number",
        required:true,
        default:0

    },
    email:{
        type:"string",
        required:true,
        unique:true

    },
    refreshToken:{
        type:String,
        required:true
    }

},{timestamps:true});

export const User=mongoose.model("User",userSchema);

//Mongoose stores this model as users

