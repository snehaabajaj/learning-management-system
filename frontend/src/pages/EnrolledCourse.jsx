import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import { serverUrl } from '../App';
import { normalizeCourseList } from '../utils/courseData';
import CourseProgressBar from '../components/CourseProgressBar.jsx';
import CertificateBadge from './CertificateBadge.jsx';



function EnrolledCourse() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progressByCourseId, setProgressByCourseId] = useState({});
  // certificateByCourseId kept for future enhancement






  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const res = await axios.get(`${serverUrl}/api/user/enrolled-courses`, {
          withCredentials: true
        });
        const normalized = normalizeCourseList(res.data);
        setCourses(normalized);

        // Fetch progress for each enrolled course
        const progressPairs = await Promise.all(
          normalized.map(async (course) => {
            try {
              const pRes = await axios.get(`${serverUrl}/api/progress/course/${course.id}`, {
                withCredentials: true
              });
              return [String(course.id), pRes.data];
            } catch (err) {
              void err;
              return [String(course.id), null];
            }
          })
        );

        const map = {};
        progressPairs.forEach(([courseId, data]) => {
          if (data) map[courseId] = data;
        });
        setProgressByCourseId(map);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, []);


  if (loading) {
    return <p className="text-center mt-10">Loading enrolled courses...</p>;
  }

  return (
    <div className="min-h-screen w-full px-4 py-9 bg-gray-50">
      <FaArrowLeftLong
        className="absolute top-[3%] md:top-[6%] left-[5%] w-[22px] h-[22px] cursor-pointer"
        onClick={() => navigate("/")}
      />

      <h1 className="text-3xl text-center font-bold text-gray-800 mb-6">
        My Enrolled Courses
      </h1>

      {courses.length === 0 ? (
        <p className="text-gray-500 text-center">
          You haven’t enrolled in any course yet.
        </p>
      ) : (
        <div className="flex items-center justify-center flex-wrap gap-[30px]">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden border"
            >
              <img
                src={course.thumbnail || "https://via.placeholder.com/300x200?text=No+Thumbnail"}
                alt={course.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {course.title}
                </h2>
                <p className="text-sm text-gray-600 mb-2">
                  {course.category}
                </p>
                <p className="text-sm text-gray-700">{course.level}</p>

                {progressByCourseId[String(course.id)] && (
                  <div className="mt-3">
                    <CourseProgressBar
                      percentage={progressByCourseId[String(course.id)].percentage}
                      completedLectures={progressByCourseId[String(course.id)].completedLectures}
                      totalLectures={progressByCourseId[String(course.id)].totalLectures}
                    />

                    {progressByCourseId[String(course.id)]?.percentage === 100 && (
                      <div className="mt-2 p-2 rounded-lg border border-green-200 bg-green-50">
                        <p className="text-xs text-green-800 font-semibold">Certificate ready</p>
                      </div>
                    )}
                  </div>
                )}


                <button
                  className="px-[10px] text-center py-[10px] border-2 bg-black border-black text-white rounded-[10px] text-[15px] mt-[10px] hover:bg-gray-600"
                  onClick={() => navigate(`/viewlecture/${course.id}`)}
                >
                  Watch Now
                </button>

              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EnrolledCourse;
