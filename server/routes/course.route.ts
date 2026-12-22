import express from "express";
import {getAllCourses,getCourseContent,getSingleCourse,uploadCourse} from "../controllers/course.controller";
import {authorizeRoles,isAuthenticated} from "../middleware/auth";
const courseRouter=express.Router();
courseRouter.post("/create-course",isAuthenticated,authorizeRoles("admin"),uploadCourse);
courseRouter.get("/get-courses",getAllCourses);
courseRouter.get("/get-course/:id",getSingleCourse);
courseRouter.get("/get-course-content/:id",isAuthenticated,getCourseContent);
export default courseRouter;