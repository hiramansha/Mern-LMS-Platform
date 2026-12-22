import { Request, Response, NextFunction } from "express";
import CourseModel from "../models/course.model";
import NotificationModel from "../models/notification.model";
import { CatchAsyncError } from "../middleware/catchAsyncErrors";
import ErrorHandler from "../utils/ErrorHandler";

export const uploadCourse = CatchAsyncError(
  async (req: Request, res: Response, _next: NextFunction) => {
    const course = await CourseModel.create(req.body);
    res.status(201).json({ success: true, course });
  }
);

export const getAllCourses = CatchAsyncError(
  async (_req: Request, res: Response, _next: NextFunction) => {
    const courses = await CourseModel.find().select(
      "-courseData.videoUrl -courseData.suggestion -courseData.questions -courseData.links"
    );
    res.status(200).json({ success: true, courses });
  }
);

export const getSingleCourse = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const course = await CourseModel.findById(req.params.id).select(
      "-courseData.videoUrl -courseData.suggestion -courseData.questions -courseData.links"
    );
    if (!course) return next(new ErrorHandler("Course not found", 404));
    res.status(200).json({ success: true, course });
  }
);

export const getCourseContent = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;
    const userCourses = user?.courses || [];
    const exists = userCourses.some((c: any) => c.courseId === req.params.id);
    if (user?.role !== "admin" && !exists) {
      return next(new ErrorHandler("You are not eligible to access this course", 403));
    }
    const course = await CourseModel.findById(req.params.id);
    if (!course) return next(new ErrorHandler("Course not found", 404));
    res.status(200).json({ success: true, content: course.courseData });
  }
);

export const addQuestion = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { question, courseId, contentId } = req.body;
    const course = await CourseModel.findById(courseId);
    if (!course) return next(new ErrorHandler("Course not found", 404));
    const content = course.courseData?.find(
      (item: any) => String(item?._id) === String(contentId)
    );
    if (!content) return next(new ErrorHandler("Invalid content id", 400));

    const newQ = { user: (req as any).user, question, questionReplies: [] };
    content.questions = content.questions || [];
    content.questions.push(newQ);

    const notif = await NotificationModel.create({
      userId: String((req as any).user?._id || ""),
      title: "New Question",
      message: "New question in " + course.name,
    });
    const io = (req.app as any).get("io");
    if (io) io.emit("newNotification", notif);

    await course.save();
    res.status(200).json({ success: true, course });
  }
);

export const addReview = CatchAsyncError(
  async (req: Request, res: Response, next: NextFunction) => {
    const { review, rating } = req.body;
    const course = await CourseModel.findById(req.params.id);
    if (!course) return next(new ErrorHandler("Course not found", 404));

    course.reviews = course.reviews || [];
    course.reviews.push({
      user: (req as any).user,
      rating: Number(rating || 5),
      comment: review,
      commentReplies: [],
    });

    const total = course.reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0);
    course.ratings = course.reviews.length ? total / course.reviews.length : 0;

    const notif = await NotificationModel.create({
      userId: String((req as any).user?._id || ""),
      title: "New Review",
      message: "New review on " + course.name,
    });
    const io = (req.app as any).get("io");
    if (io) io.emit("newNotification", notif);

    await course.save();
    res.status(200).json({ success: true, course });
  }
);
