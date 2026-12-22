require("dotenv").config();import express,{NextFunction,Request,Response} from "express";import cors from "cors";import cookieParser from "cookie-parser";import userRouter from "./routes/user.route";
import courseRouter from "./routes/course.route";
import orderRouter from "./routes/order.route";
import notificationRouter from "./routes/notification.route";
import {ErrorMiddleware} from "./middleware/error";export const app=express();app.use(express.json({limit:"50mb"}));app.use(cookieParser());app.use(cors({origin:process.env.ORIGIN||"http://localhost:3000",credentials:true}));app.use("/api/v1",userRouter);
app.use("/api/v1",courseRouter);
app.use("/api/v1",orderRouter,notificationRouter);
app.get("/test",(req:Request,res:Response)=>{res.status(200).json({success:true,message:"LMS API is working!"});});app.all("/{*any}",(req:Request,res:Response,next:NextFunction)=>{const err:any=new Error(`Route ${req.originalUrl} not found`);err.statusCode=404;next(err);});app.use(ErrorMiddleware);
