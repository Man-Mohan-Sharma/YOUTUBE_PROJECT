import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import { DB_NAME } from "./constants.js";

import connectDB from "./db/index.js";

connectDB();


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