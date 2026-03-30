import { Review, Course, User } from "../models/index.js";

export const addReview = async (req, res) => {
  try {
    const { rating, comment, courseId } = req.body;
    const userId = req.userId;

    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ message: "Rating must be between 1 and 5" });
    if (!comment?.trim()) return res.status(400).json({ message: "Comment is required" });

    const course = await Course.findByPk(courseId, {
      include: [{ model: User, as: "enrolledStudents", attributes: ["id"] }]
    });
    if (!course) return res.status(404).json({ message: "Course not found" });

    const isEnrolled = course.enrolledStudents.some(s => String(s.id) === String(userId));
    if (!isEnrolled) return res.status(403).json({ message: "You must be enrolled to review this course" });

    const alreadyReviewed = await Review.findOne({ where: { courseId, userId } });
    if (alreadyReviewed) return res.status(400).json({ message: "You have already reviewed this course" });

    const review = await Review.create({
      courseId,
      userId,
      rating,
      comment
    });

    return res.status(201).json(review);
  } catch (error) {
    console.error("Add Review Error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export const getCourseReviews = async (req, res) => {
  try {
    const { courseId } = req.params;
    const reviews = await Review.findAll({ where: { courseId } });
    return res.status(200).json(reviews);
  } catch (error) {
    return res.status(500).json({ message: "Error fetching reviews" });
  }
};


export const getAllReviews = async (req, res) => {
  try {
    const reviews = await Review.findAll({
      include: [{ model: User, as: "user", attributes: ["name", "photoUrl", "role"] }],
      order: [["reviewedAt", "DESC"]]
    });

    return res.status(200).json(reviews);
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return res.status(500).json({ message: "Failed to fetch reviews" });
  }
};
