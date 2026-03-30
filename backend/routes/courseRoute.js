import express from "express"
import isAuth from "../middlewares/isAuth.js"
import authorize from "../middlewares/authorize.js"
import { createCourse, createLecture, editCourse, editLecture, getCourseById, getCourseLecture, getCreatorById, getCreatorCourses, getPublishedCourses, removeCourse, removeLecture } from "../controllers/courseController.js"
import upload from "../middlewares/multer.js"

let courseRouter = express.Router()

courseRouter.post("/create",isAuth,authorize("educator"),createCourse)
courseRouter.get("/getpublishedcourses",getPublishedCourses)
courseRouter.get("/getcreatorcourses",isAuth,authorize("educator"),getCreatorCourses)
courseRouter.post("/editcourse/:courseId",isAuth,authorize("educator"),upload.single("thumbnail"),editCourse)
courseRouter.get("/getcourse/:courseId",isAuth,getCourseById)
courseRouter.delete("/removecourse/:courseId",isAuth,authorize("educator"),removeCourse)
courseRouter.post("/createlecture/:courseId",isAuth,authorize("educator"),createLecture)
courseRouter.get("/getcourselecture/:courseId",isAuth,getCourseLecture)
courseRouter.post("/editlecture/:lectureId",isAuth,authorize("educator"),upload.single("videoUrl"),editLecture)
courseRouter.delete("/removelecture/:lectureId",isAuth,authorize("educator"),removeLecture)
courseRouter.post("/getcreator",isAuth,getCreatorById)







export default courseRouter