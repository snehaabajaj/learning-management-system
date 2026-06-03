import express from 'express';
import isAuth from '../middlewares/isAuth.js';
import { getCourseProgress, markLectureProgress } from '../controllers/progressController.js';

const progressRouter = express.Router();

progressRouter.get('/course/:courseId', isAuth, getCourseProgress);
progressRouter.post('/lecture/:lectureId', isAuth, markLectureProgress);

export default progressRouter;

