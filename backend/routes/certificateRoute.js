import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { getCertificateForCourse, issueCertificateForCourse } from "../controllers/certificateController.js";

const router = express.Router();

// Get certificate for this course for the authenticated user
router.get("/:courseId", isAuth, getCertificateForCourse);

// Issue a certificate once course is completed
router.post("/issue/:courseId", isAuth, issueCertificateForCourse);

export default router;

