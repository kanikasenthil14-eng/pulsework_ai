
import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/furnitureRuter.js"
import cors from "cors";

const app=express();
app.use(cors({
    origin: "http://localhost:5173"
}));
//read json  data from request body
app.use(express.json());//reseve and send data in json format
//add security header
app.use(helmet());
app.use("/api/furniture",studentRouter)//end point        after creating router folder

//simple api route
app.get("/api/furniture",(req,res)=>{
    res.json({
        "message":"furniture api"
    })
})

app.get("/api/test",(req,res,next)=>{
    next(new Error("demo error"))
})
app.use(errorHandler);


export default app;
