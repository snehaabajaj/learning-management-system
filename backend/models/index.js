import sequelize from '../configs/db.js';
import User from './userModel.js';
import Course from './courseModel.js';
import Lecture from './lectureModel.js';
import Review from './reviewModel.js';
import Order from './orderModel.js';

// Many-To-Many: Student enrollments in multiple courses
User.belongsToMany(Course, { as: "enrolledCourses", through: "Enrollment", foreignKey: "userId" });
Course.belongsToMany(User, { as: "enrolledStudents", through: "Enrollment", foreignKey: "courseId" });

// One-To-Many: 1 Creator -> Many Courses
User.hasMany(Course, { as: "createdCourses", foreignKey: "creatorId" });
Course.belongsTo(User, { as: "creator", foreignKey: "creatorId" });

// One-To-Many: 1 Course -> Many Lectures
Course.hasMany(Lecture, { as: "lectures", foreignKey: "courseId", onDelete: 'CASCADE' });
Lecture.belongsTo(Course, { as: "course", foreignKey: "courseId" });

// One-To-Many: 1 Course -> Many Reviews
Course.hasMany(Review, { as: "reviews", foreignKey: "courseId", onDelete: 'CASCADE' });
Review.belongsTo(Course, { as: "course", foreignKey: "courseId" });

// One-To-Many: 1 User -> Many Reviews
User.hasMany(Review, { foreignKey: "userId", onDelete: 'CASCADE' });
Review.belongsTo(User, { as: "user", foreignKey: "userId" });

// Order relationships
Order.belongsTo(Course, { foreignKey: "courseId" });
Order.belongsTo(User, { as: "student", foreignKey: "userId" });

export {
    sequelize,
    User,
    Course,
    Lecture,
    Review,
    Order
};
