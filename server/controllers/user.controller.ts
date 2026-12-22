require("dotenv").config();
import { Request, Response, NextFunction } from "express";
import jwt, { Secret } from "jsonwebtoken";
import userModel, { IUser } from "../models/user.model";
import ErrorHandler from "../utils/ErrorHandler";
import { CatchAsyncError } from "../middleware/catchAsyncErrors";
import sendMail from "../utils/sendMail";
import jwt_pkg, { JwtPayload } from "jsonwebtoken";
import { redis } from "../utils/redis";
import { accessTokenOptions, refreshTokenOptions, sendToken } from "../utils/jwt";

interface IRegistrationBody {
  name: string;
  email: string;
  password: string;
  avatar?: string;
}

export const createActivationToken = (user: any) => {
  const activationCode = Math.floor(1000 + Math.random() * 9000).toString();
  const token = jwt.sign(
    { user, activationCode },
    process.env.ACTIVATION_SECRET as Secret,
    { expiresIn: "5m" }
  );
  return { token, activationCode };
};

export const registrationUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, password } = req.body as IRegistrationBody;

    const isEmailExist = await userModel.findOne({ email });
    if (isEmailExist) {
      return next(new ErrorHandler("Email already exists", 400));
    }

    const user: IRegistrationBody = { name, email, password };
    const activationToken = createActivationToken(user);
    const data = { user: { name: user.name }, activationCode: activationToken.activationCode };

    try {
      await sendMail({
        email: user.email,
        subject: "Activate your LMS account",
        template: "activation-mail.ejs",
        data,
      });

      res.status(201).json({
        success: true,
        message: `Please check your email (${user.email}) to activate your account!`,
        activationToken: activationToken.token,
      });
    } catch (error: any) {
      return next(new ErrorHandler(error.message, 400));
    }
  }
);

interface IActivationRequest {
  activation_token: string;
  activation_code: string;
}

export const activateUser = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { activation_token, activation_code } = req.body as IActivationRequest;

    const newUser: { user: IUser; activationCode: string } = jwt.verify(
      activation_token,
      process.env.ACTIVATION_SECRET as string
    ) as { user: IUser; activationCode: string };

    if (newUser.activationCode !== activation_code) {
      return next(new ErrorHandler("Invalid activation code", 400));
    }

    const { name, email, password } = newUser.user;
    const existUser = await userModel.findOne({ email });
    if (existUser) {
      return next(new ErrorHandler("Email already exists", 400));
    }

    await userModel.create({ name, email, password });

    res.status(201).json({
      success: true,
      message: "Account activated successfully!",
    });
  }
);

export const loginUser = CatchAsyncError(
    async (req: Request, res: Response, next: NextFunction) => {
      const { email, password } = req.body;
      if (!email || !password) {
        return next(new ErrorHandler("Please enter email and password", 400));
      }
      const user = await userModel.findOne({ email }).select("+password");
      if (!user || !(await user.comparePassword(password))) {
        return next(new ErrorHandler("Invalid email or password", 401));
      }
      await sendToken(user, 200, res);
    }
  );

  export const logoutUser = CatchAsyncError(
    async (req: Request, res: Response, next: NextFunction) => {
      res.cookie("access_token", "", { maxAge: 1 });
      res.cookie("refresh_token", "", { maxAge: 1 });
      const userId = (req as any).user?._id;
      if (userId) {
        await redis.del(String(userId));
      }
      res.status(200).json({ success: true, message: "Logged out successfully" });
    }
  );

  export const updateAccessToken = CatchAsyncError(
    async (req: Request, res: Response, next: NextFunction) => {
      const refresh_token = req.cookies.refresh_token as string;
      const decoded = jwt_pkg.verify(
        refresh_token,
        process.env.REFRESH_TOKEN as string
      ) as JwtPayload;
      if (!decoded?.id) {
        return next(new ErrorHandler("Could not refresh token", 400));
      }
      const session = await redis.get(decoded.id);
      if (!session) {
        return next(new ErrorHandler("Please login for access this resource", 401));
      }
      const user = JSON.parse(session);
      const accessToken = jwt_pkg.sign({ id: user._id }, process.env.ACCESS_TOKEN as string, {
        expiresIn: "5m",
      });
      const refreshToken = jwt_pkg.sign({ id: user._id }, process.env.REFRESH_TOKEN as string, {
        expiresIn: "3d",
      });
      (req as any).user = user;
      res.cookie("access_token", accessToken, accessTokenOptions);
      res.cookie("refresh_token", refreshToken, refreshTokenOptions);
      await redis.set(user._id, JSON.stringify(user));
      res.status(200).json({ success: true, accessToken });
    }
  );
  
export const getUserInfo=CatchAsyncError(async(req:Request,res:Response,next:NextFunction)=>{const id=(req as any).user?._id;const user=await userModel.findById(id);if(!user)return next(new ErrorHandler("User not found",404));res.status(200).json({success:true,user});});
export const getAllUsersAdmin=CatchAsyncError(async(_req:Request,_res:Response,next:NextFunction)=>{const users=await userModel.find().sort({createdAt:-1});_res.status(200).json({success:true,users});});
