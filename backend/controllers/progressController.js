import { Course, Lecture, LectureProgress } from '../models/index.js';

const hasCourseAccess = async (course, userId) => {
  if (!course) return false;
  if (String(course.creatorId) === String(userId)) return true;
  const enrolledStudents = await course.getEnrolledStudents({ attributes: ['id'] });
  return enrolledStudents.some((s) => String(s.id) === String(userId));
};

export const getCourseProgress = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId;

    const course = await Course.findByPk(courseId, {
      include: [{ model: Lecture, as: 'lectures', attributes: ['id'] }]
    });

    if (!course) return res.status(404).json({ message: 'Course not found' });

    const hasAccess = await hasCourseAccess(course, userId);
    if (!hasAccess) return res.status(403).json({ message: 'You must be enrolled to view progress' });


    const totalLectures = course.lectures?.length || 0;

    const progressRows = await LectureProgress.findAll({
      where: { userId, courseId },
      attributes: ['lectureId', 'isCompleted']
    });

    const completedLectures = progressRows.filter((p) => p.isCompleted).length;
    const percentage = totalLectures === 0 ? 0 : Math.round((completedLectures / totalLectures) * 100);

    res.status(200).json({
      courseId: Number(courseId),
      totalLectures,
      completedLectures,
      percentage,
      completedLectureIds: progressRows.filter((p) => p.isCompleted).map((p) => p.lectureId)
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch course progress' });
  }
};

export const markLectureProgress = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const userId = req.userId;
    const { isCompleted } = req.body;

    const lecture = await Lecture.findByPk(lectureId);
    if (!lecture) return res.status(404).json({ message: 'Lecture not found' });

    const course = await Course.findByPk(lecture.courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    const hasAccess = await hasCourseAccess(course, userId);
    if (!hasAccess) return res.status(403).json({ message: 'You must be enrolled to update progress' });


    const completed = Boolean(isCompleted ?? true);

    const [row, created] = await LectureProgress.findOrCreate({
      where: { userId, lectureId },
      defaults: { userId, lectureId, courseId: lecture.courseId, isCompleted: completed, completedAt: completed ? new Date() : null }
    });

    if (!created) {
      row.courseId = lecture.courseId;
      row.isCompleted = completed;
      row.completedAt = completed ? new Date() : null;
      await row.save();
    }

    res.status(200).json({
      message: 'Progress updated',
      lectureId: Number(lectureId),
      courseId: lecture.courseId,
      isCompleted: completed
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update lecture progress' });
  }
};

