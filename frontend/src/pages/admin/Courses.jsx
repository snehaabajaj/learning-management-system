import React, { useEffect } from 'react'
import EducatorNav from '../../components/EducatorNav';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { serverUrl } from '../../App';
import { toast } from 'react-toastify';
import { setCreatorCourseData } from '../../redux/courseSlice';
import img1 from "../../assets/empty.jpg"
import { FaBookOpen, FaUsers } from 'react-icons/fa';
import { MdAdd } from 'react-icons/md';

function Courses() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { creatorCourseData } = useSelector(state => state.course)

  useEffect(() => {
    const controller = new AbortController()
    const getCreatorData = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/course/getcreatorcourses", { withCredentials: true, signal: controller.signal })
        dispatch(setCreatorCourseData(result.data))
      } catch (error) {
        if (axios.isCancel(error) || error.name === 'CanceledError') return
        console.log(error)
        toast.error(error.response?.data?.message || "Error fetching courses")
      }
    }
    getCreatorData()
    return () => controller.abort()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <EducatorNav />
      <div className="max-w-5xl mx-auto px-4 pt-24 pb-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">My Courses</h1>
            <p className="text-sm text-gray-500 mt-0.5">{creatorCourseData?.length || 0} courses created</p>
          </div>
          <button
            onClick={() => navigate("/createcourses")}
            className="flex items-center gap-2 bg-black text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer"
          >
            <MdAdd size={18} /> Create Course
          </button>
        </div>

        {/* Course grid */}
        {creatorCourseData?.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm flex flex-col items-center justify-center py-24 text-gray-400">
            <FaBookOpen size={36} className="mb-4 opacity-20" />
            <p className="text-sm mb-4">You haven't created any courses yet.</p>
            <button
              onClick={() => navigate("/createcourses")}
              className="bg-black text-white px-5 py-2 rounded-lg text-sm hover:bg-gray-800 transition cursor-pointer"
            >
              Create your first course
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {creatorCourseData?.map((course, index) => (
              <div
                key={index}
                onClick={() => navigate(`/addcourses/${course?.id}`)}
                className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition cursor-pointer group"
              >
                {/* Thumbnail */}
                <div className="relative w-full aspect-video overflow-hidden bg-gray-100">
                  <img
                    src={course?.thumbnail || img1}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className={`absolute top-3 right-3 text-xs px-2.5 py-1 rounded-full font-medium ${course?.isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                    {course?.isPublished ? 'Published' : 'Draft'}
                  </span>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h2 className="text-sm font-semibold text-gray-800 truncate mb-1">{course?.title}</h2>
                  {course?.subTitle && <p className="text-xs text-gray-400 truncate mb-3">{course?.subTitle}</p>}

                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <FaUsers size={11} /> {course?.enrolledStudents?.length || 0} students
                      </span>
                      <span className="flex items-center gap-1">
                        <FaBookOpen size={11} /> {course?.lectures?.length || 0} lectures
                      </span>
                    </div>
                    <span className="font-semibold text-gray-700">
                      {course?.price ? `₹${course.price}` : 'Free'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Courses
