import { Course, Lecture, User, Review } from "../models/index.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

const hasFullCourseAccess = (course, userId) => {
    if (!course || !userId) return false;
    if (String(course.creatorId) === String(userId)) return true;
    return course.enrolledStudents?.some(student => String(student.id) === String(userId)) || false;
};

const serializeCourseLectures = (course, userId) => {
    const courseResponse = course.toJSON();
    const fullAccess = hasFullCourseAccess(courseResponse, userId);
    courseResponse.lectures = fullAccess
        ? courseResponse.lectures
        : (courseResponse.lectures || []).filter(lecture => lecture.isPreviewFree);
    courseResponse.hasFullAccess = fullAccess;
    return courseResponse;
};

export const createCourse = async (req, res) => {
    try {
        const { title, category } = req.body;
        if (!title || !category) {
            return res.status(400).json({ message: "title and category is required" });
        }
        const course = await Course.create({
            title,
            category,
            creatorId: req.userId
        });
        return res.status(201).json(course);
    } catch (error) {
        return res.status(500).json({ message: `Failed to create course ${error}` });
    }
}

export const getPublishedCourses = async (req, res) => {
    try {
        const courses = await Course.findAll({
            where: { isPublished: true },
            include: [
                { model: Lecture, as: "lectures" },
                { model: Review, as: "reviews" },
                { model: User, as: "enrolledStudents", attributes: ["id"] }
            ]
        });
        return res.status(200).json(courses.map(course => serializeCourseLectures(course, null)));
    } catch (error) {
        return res.status(500).json({ message: `Failed to get All courses ${error}` });
    }
}

export const getCreatorCourses = async (req, res) => {
    try {
        const userId = req.userId;
        const courses = await Course.findAll({
            where: { creatorId: userId },
            include: [
                { model: User, as: "enrolledStudents", attributes: ["id"] },
                { model: Lecture, as: "lectures", attributes: ["id"] }
            ]
        });
        return res.status(200).json(courses);
    } catch (error) {
        return res.status(500).json({ message: `Failed to get creator courses ${error}` });
    }
}

export const editCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const { title, subTitle, description, category, level, price, isPublished } = req.body;

        let course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        if (course.creatorId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You are not authorized to edit this course" });
        }

        let thumbnail;
        if (req.file) {
            thumbnail = await uploadOnCloudinary(req.file.path);
        }

        // FormData sends strings; normalize price to a clean numeric value.
        // Prevent negatives and NaN so what gets saved matches what the user entered.
        const parsedPrice = price === undefined || price === null
            ? 0
            : Number(String(price).trim());

        if (!Number.isFinite(parsedPrice) || parsedPrice < 0) {
            return res.status(400).json({ message: "Invalid price" });
        }

        const updateData = {
            title,
            subTitle,
            description,
            category,
            level,
            price: parsedPrice,
            isPublished,
            ...(thumbnail && { thumbnail })
        };

        await course.update(updateData);

        return res.status(200).json(course);
    } catch (error) {
        return res.status(500).json({ message: `Failed to update course ${error}` });
    }
}

export const getCourseById = async (req, res) => {
    try {
        const { courseId } = req.params;
        let course = await Course.findByPk(courseId, {
            include: [{ model: User, as: "enrolledStudents", attributes: ["id"] }]
        });
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        return res.status(200).json(course);
    } catch (error) {
        return res.status(500).json({ message: `Failed to get course ${error}` });
    }
}

export const removeCourse = async (req, res) => {
    try {
        const courseId = req.params.courseId;
        const course = await Course.findByPk(courseId);

        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        if (course.creatorId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You are not authorized to remove this course" });
        }

        await course.destroy();
        return res.status(200).json({ message: "Course Removed Successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Failed to remove course ${error}` });
    }
};

export const createLecture = async (req, res) => {
    try {
        const { lectureTitle } = req.body;
        const { courseId } = req.params;

        if (!lectureTitle || !courseId) {
            return res.status(400).json({ message: "Lecture Title required" });
        }
        
        const course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        if (course.creatorId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You are not authorized to add lectures to this course" });
        }
        
        const lecture = await Lecture.create({ lectureTitle, courseId });
        
        return res.status(201).json({ lecture, course });
    } catch (error) {
        return res.status(500).json({ message: `Failed to Create Lecture ${error}` });
    }
}

export const getCourseLecture = async (req, res) => {
    try {
        const { courseId } = req.params;
        const course = await Course.findByPk(courseId, {
            include: [
                { model: Lecture, as: "lectures" },
                { model: User, as: "enrolledStudents", attributes: ["id"] }
            ]
        });
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        return res.status(200).json(serializeCourseLectures(course, req.userId));
    } catch (error) {
        return res.status(500).json({ message: `Failed to get Lectures ${error}` });
    }
}

export const editLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const { isPreviewFree, lectureTitle } = req.body;
        
        const lecture = await Lecture.findByPk(lectureId);
        if (!lecture) {
            return res.status(404).json({ message: "Lecture not found" });
        }
        
        const course = await Course.findByPk(lecture.courseId);
        if (course && course.creatorId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You are not authorized to edit this lecture" });
        }
        
        let updateAttrs = { isPreviewFree: isPreviewFree === 'true' || isPreviewFree === true };
        if (req.file) {
            const secureUrl = await uploadOnCloudinary(req.file.path);
            if (secureUrl) updateAttrs.videoUrl = secureUrl;
        }
        if (lectureTitle) {
            updateAttrs.lectureTitle = lectureTitle;
        }

        await lecture.update(updateAttrs);
        return res.status(200).json(lecture);
    } catch (error) {
        return res.status(500).json({ message: `Failed to edit Lectures ${error}` });
    }
}

export const removeLecture = async (req, res) => {
    try {
        const { lectureId } = req.params;
        const lecture = await Lecture.findByPk(lectureId);
        
        if (!lecture) {
            return res.status(404).json({ message: "Lecture not found" });
        }
        
        const course = await Course.findByPk(lecture.courseId);
        if (course && course.creatorId.toString() !== req.userId.toString()) {
            return res.status(403).json({ message: "You are not authorized to remove this lecture" });
        }
        
        await lecture.destroy();
        return res.status(200).json({ message: "Lecture Remove Successfully" });
    } catch (error) {
        return res.status(500).json({ message: `Failed to remove Lectures ${error}` });
    }
}

export const getCreatorById = async (req, res) => {
    try {
        const { userId } = req.body;
        const user = await User.findByPk(userId, {
            attributes: { exclude: ['password'] }
        });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: "get Creator error" });
    }
};
