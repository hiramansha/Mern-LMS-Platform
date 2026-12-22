import { NextFunction, Request, Response } from "express";
import ErrorHandler from "../utils/ErrorHandler";

export const ErrorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal server error";

  if (err.name === "CastError") {
    err = new ErrorHandler(`Resource not found. Invalid: ${err.path}`, 400);
  }
  if (err.code === 11000) {
    err = new ErrorHandler(`Duplicate ${Object.keys(err.keyValue)} entered`, 400);
  }
  if (err.name === "JsonWebTokenError") {
    err = new ErrorHandler("Json web token is invalid, try again", 400);
  }
  if (err.name === "TokenExpiredError") {
    err = new ErrorHandler("Json web token is expired, try again", 400);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};
