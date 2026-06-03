import sequelize from '../configs/db.js';
import User from './userModel.js';
import Course from './courseModel.js';
import Lecture from './lectureModel.js';
import Review from './reviewModel.js';
import Order from './orderModel.js';
import LectureProgress from './lectureProgressModel.js';
import Certificate from './certificateModel.js';

// Many-To-Many: Student enrollments in multiple courses
User.belongsToMany(Course, { as: "enrolledCourses", through: "Enrollment", foreignKey: "userId" });
Course.belongsToMany(User, { as: "enrolledStudents", through: "Enrollment", foreignKey: "courseId" });

// Progress tracking
User.hasMany(LectureProgress, { as: 'lectureProgress', foreignKey: 'userId', onDelete: 'CASCADE' });
LectureProgress.belongsTo(User, { as: 'student', foreignKey: 'userId' });

Course.hasMany(LectureProgress, { as: 'lectureProgressRows', foreignKey: 'courseId', onDelete: 'CASCADE' });
LectureProgress.belongsTo(Course, { as: 'course', foreignKey: 'courseId' });

Lecture.hasMany(LectureProgress, { as: 'lectureProgressRows', foreignKey: 'lectureId', onDelete: 'CASCADE' });
LectureProgress.belongsTo(Lecture, { as: 'lecture', foreignKey: 'lectureId' });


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

// Certificate issuing
User.hasMany(Certificate, { as: 'certificates', foreignKey: 'userId', onDelete: 'CASCADE' });
Certificate.belongsTo(User, { as: 'student', foreignKey: 'userId' });

Course.hasMany(Certificate, { as: 'certificatesRows', foreignKey: 'courseId', onDelete: 'CASCADE' });
Certificate.belongsTo(Course, { as: 'course', foreignKey: 'courseId' });

export {
    sequelize,
    User,
    Course,
    Lecture,
    Review,
    Order,
    LectureProgress,
    Certificate
};


