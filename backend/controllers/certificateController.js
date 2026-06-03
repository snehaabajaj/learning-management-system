import crypto from 'crypto';
import { Certificate, Course, Lecture, LectureProgress } from '../models/index.js';

// Helper: stable idempotency key
const makeCertificateCode = ({ userId, courseId }) => {
  const rand = crypto.randomBytes(10).toString('hex');
  return `CERT-${courseId}-${userId}-${rand}`;
};

const hasCourseAccess = async (course, userId) => {
  if (!course) return false;
  if (String(course.creatorId) === String(userId)) return true;
  const enrolledStudents = await course.getEnrolledStudents({ attributes: ['id'] });
  return enrolledStudents.some((s) => String(s.id) === String(userId));
};

export const issueCertificateForCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId;

    const course = await Course.findByPk(courseId, {
      include: [{ model: Lecture, as: 'lectures', attributes: ['id'] }],
    });

    if (!course) return res.status(404).json({ message: 'Course not found' });

    const hasAccess = await hasCourseAccess(course, userId);
    if (!hasAccess) return res.status(403).json({ message: 'You must be enrolled to issue a certificate' });

    const lectures = course.lectures || [];
    const totalLectures = lectures.length;

    // If there are no lectures, consider it not completable.
    if (totalLectures === 0) {
      return res.status(400).json({ message: 'Course has no lectures' });
    }

    // Check completion for all lectures.
    const completionRows = await LectureProgress.findAll({
      where: {
        userId,
        courseId: Number(courseId),
      },
      attributes: ['lectureId', 'isCompleted'],
    });

    const completedCount = completionRows.filter((p) => p.isCompleted).length;

    if (completedCount !== totalLectures) {
      return res.status(400).json({ message: 'Course not completed yet' });
    }

    const [cert, created] = await Certificate.findOrCreate({
      where: { userId, courseId: Number(courseId) },
      defaults: {
        userId,
        courseId: Number(courseId),
        certificateCode: makeCertificateCode({ userId, courseId: Number(courseId) }),
        issuedAt: new Date(),
        status: 'ISSUED',
      },
    });

    return res.status(200).json({
      message: created ? 'Certificate issued successfully' : 'Certificate already issued',
      certificate: {
        id: cert.id,
        courseId: cert.courseId,
        userId: cert.userId,
        certificateCode: cert.certificateCode,
        issuedAt: cert.issuedAt,
        status: cert.status,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to issue certificate' });
  }
};

export const getCertificateForCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const userId = req.userId;

    const cert = await Certificate.findOne({
      where: { userId, courseId: Number(courseId) },
    });

    if (!cert) return res.status(404).json({ message: 'Certificate not found' });

    return res.status(200).json({
      certificate: {
        id: cert.id,
        courseId: cert.courseId,
        userId: cert.userId,
        certificateCode: cert.certificateCode,
        issuedAt: cert.issuedAt,
        status: cert.status,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Failed to fetch certificate' });
  }
};

