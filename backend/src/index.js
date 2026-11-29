import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

import connectDB from "./db/index.js";
import {app} from "./app.js"
connectDB()
.then(()=>{
    app.on("error",(error)=>{
        console.log("ERROR : ",error);
        throw(error)
    });
    app.listen(process.env.PORT || 8000, ()=>{
        console.log(`server is running on port ${process.env.PORT}`)
    })
})
.catch((err)=>{
    console.log("mongo db connection failed !!!",err)
})


/*

import express from "express";

const app = express();

(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log("MongoDB is connected successfully")
        app.on("error",(error)=>{
            console.log("ERROR: ", error);
            throw error;
        });
        app.listen(process.env.PORT,()=>
            console.log(`App is listening on  port ${process.env.PORT}`));
    } catch (error) {
       console.log("ERROR: ",error);
       throw error;
    }
})();

*/