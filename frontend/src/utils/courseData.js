export const normalizeLecture = (lecture = {}) => ({
  id: lecture.id ?? null,
  lectureTitle: lecture.lectureTitle || '',
  videoUrl: lecture.videoUrl || null,
  isPreviewFree: Boolean(lecture.isPreviewFree),
  courseId: lecture.courseId ?? null,
  createdAt: lecture.createdAt || null,
  updatedAt: lecture.updatedAt || null,
})

export const normalizeCourse = (course = {}) => {
  const lectures = Array.isArray(course.lectures) ? course.lectures.map(normalizeLecture) : []
  const reviews = Array.isArray(course.reviews) ? course.reviews : []
  const enrolledStudents = Array.isArray(course.enrolledStudents) ? course.enrolledStudents : []
  const priceNumber = Number(course.price)

  return {
    ...course,
    id: course.id ?? null,
    title: course.title || '',
    subTitle: course.subTitle || '',
    description: course.description || '',
    category: course.category || 'Others',
    level: course.level || 'Beginner',
    price: Number.isFinite(priceNumber) ? priceNumber : 0,
    thumbnail: course.thumbnail || '',
    isPublished: Boolean(course.isPublished),
    creatorId: course.creatorId ?? course.creator?.id ?? null,
    lectures,
    reviews,
    enrolledStudents,
    hasFullAccess: Boolean(course.hasFullAccess),
    lectureCount: lectures.length,
    reviewCount: reviews.length,
    enrolledCount: enrolledStudents.length,
    previewLectureCount: lectures.filter((lecture) => lecture.isPreviewFree).length,
    uploadedLectureCount: lectures.filter((lecture) => lecture.videoUrl).length,
  }
}

export const normalizeCourseList = (courses) => {
  if (!Array.isArray(courses)) return []
  return courses.map(normalizeCourse)
}

export const normalizeUser = (user = {}) => ({
  ...user,
  enrolledCourses: normalizeCourseList(user.enrolledCourses),
})
