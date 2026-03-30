import { User, Course } from "../models/index.js";

export const enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.userId;

        if (!courseId) {
            return res.status(400).json({ message: "Course ID is required" });
        }

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }

        if (course.creatorId.toString() === userId.toString()) {
            return res.status(400).json({ message: "You cannot enroll in your own course" });
        }

        if (course.price > 0) {
            return res.status(402).json({ message: "Payment required. Access denied via free enrollment route." });
        }

        // Check if already enrolled via Sequelize auto-generated junction methods
        const isEnrolled = await user.hasEnrolledCourse(course);
        if (isEnrolled) {
            return res.status(400).json({ message: "User is already enrolled in this course" });
        }

        // Safely add via Junction Table Insert
        await user.addEnrolledCourse(course);

        return res.status(200).json({ message: "Successfully enrolled in course", course });

    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
