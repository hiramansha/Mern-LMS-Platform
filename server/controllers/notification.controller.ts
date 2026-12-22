import {Request,Response,NextFunction} from "express";
import NotificationModel from "../models/notification.model";
import ErrorHandler from "../utils/ErrorHandler";
import {CatchAsyncError} from "../middleware/catchAsyncErrors";
export const getNotifications=CatchAsyncError(async(req:Request,res:Response)=>{const notifications=await NotificationModel.find().sort({createdAt:-1});res.status(200).json({success:true,notifications});});
export const updateNotification=CatchAsyncError(async(req:Request,res:Response,next:NextFunction)=>{const notification=await NotificationModel.findById(req.params.id);if(!notification)return next(new ErrorHandler("Notification not found",404));notification.status="read";await notification.save();const notifications=await NotificationModel.find().sort({createdAt:-1});res.status(200).json({success:true,notifications});});