import {Request,Response,NextFunction} from "express";
import OrderModel from "../models/order.model";
import CourseModel from "../models/course.model";
import NotificationModel from "../models/notification.model";
import ErrorHandler from "../utils/ErrorHandler";
import {CatchAsyncError} from "../middleware/catchAsyncErrors";
export const createOrder=CatchAsyncError(async(req:Request,res:Response,next:NextFunction)=>{const {courseId,payment_info}=req.body;const user=(req as any).user;if(!user?._id)return next(new ErrorHandler("Unauthorized",401));const course=await CourseModel.findById(courseId);if(!course)return next(new ErrorHandler("Course not found",404));const order=await OrderModel.create({courseId,userId:String(user._id),payment_info});const notification=await NotificationModel.create({userId:String(user._id),title:"New Order",message:`You have a new order from ${course.name}`});const io=(req.app as any).get("io");if(io)io.emit("newNotification",notification);course.purchased=(course.purchased||0)+1;await course.save();res.status(201).json({success:true,order});});
export const getAllOrdersAdmin=CatchAsyncError(async(req:Request,res:Response)=>{const orders=await OrderModel.find().sort({createdAt:-1});res.status(200).json({success:true,orders});});