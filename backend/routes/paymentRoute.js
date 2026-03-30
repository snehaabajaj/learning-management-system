import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { User, Course } from "../models/index.js";

const router = express.Router();

router.post("/purchase", isAuth, async (req, res) => {
  try {
    const { courseId } = req.body;

    const course = await Course.findByPk(courseId);
    if (!course) return res.status(404).json({ message: "Course not found" });

    if (String(course.creatorId) === String(req.userId)) {
      return res.status(400).json({ message: "You cannot purchase your own course" });
    }

    const user = await User.findByPk(req.userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const alreadyEnrolled = await user.hasEnrolledCourse(course);
    if (alreadyEnrolled) return res.status(400).json({ message: "You are already enrolled in this course" });

    await user.addEnrolledCourse(course);

    return res.status(200).json({ message: "Enrollment successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Purchase failed" });
  }
});

export default router;
