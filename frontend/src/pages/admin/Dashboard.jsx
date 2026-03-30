import React from 'react'
import { useSelector } from "react-redux";
import EducatorNav from '../../components/EducatorNav';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import img from "../../assets/empty.jpg";
import { useNavigate } from 'react-router-dom';
import { FaUserGraduate, FaBookOpen, FaRupeeSign, FaCheckCircle, FaEdit, FaPlus, FaList } from "react-icons/fa";

function Dashboard() {
  const navigate = useNavigate()
  const { userData } = useSelector((state) => state.user);
  const { creatorCourseData } = useSelector((state) => state.course);

  // --- Derived stats ---
  const totalCourses = creatorCourseData?.length || 0;
  const publishedCourses = creatorCourseData?.filter(c => c.isPublished).length || 0;
  const draftCourses = totalCourses - publishedCourses;
  const totalStudents = creatorCourseData?.reduce((sum, c) => sum + (c.enrolledStudents?.length || 0), 0) || 0;
  const totalEarnings = creatorCourseData?.reduce((sum, course) => {
    return sum + (course.price ? course.price * (course.enrolledStudents?.length || 0) : 0);
  }, 0) || 0;

  const topCourse = creatorCourseData?.reduce((top, c) =>
    (c.enrolledStudents?.length || 0) > (top?.enrolledStudents?.length || 0) ? c : top
  , null);

  // --- Chart data ---
  const lectureChartData = creatorCourseData?.map(course => ({
    name: course.title.length > 12 ? course.title.slice(0, 12) + "…" : course.title,
    Lectures: course.lectures?.length || 0
  })) || [];

  const enrollChartData = creatorCourseData?.map(course => ({
    name: course.title.length > 12 ? course.title.slice(0, 12) + "…" : course.title,
    Students: course.enrolledStudents?.length || 0
  })) || [];

  const earningsChartData = creatorCourseData?.map(course => ({
    name: course.title.length > 12 ? course.title.slice(0, 12) + "…" : course.title,
    Earnings: course.price ? course.price * (course.enrolledStudents?.length || 0) : 0
  })) || [];

  // --- Profile completeness ---
  const completenessItems = [
    { label: "Profile photo", done: !!userData?.photoUrl },
    { label: "Bio / Description", done: !!userData?.description },
    { label: "At least one course", done: totalCourses > 0 },
    { label: "Published a course", done: publishedCourses > 0 },
  ];
  const completenessScore = Math.round((completenessItems.filter(i => i.done).length / completenessItems.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50 px-4 pt-20 pb-8 space-y-8">
      <EducatorNav />

      {/* ── Profile Header ── */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-sm p-6 flex flex-col md:flex-row items-center gap-6">
        <div className="relative">
          <img
            src={userData?.photoUrl || img}
            alt="Educator"
            className="w-24 h-24 rounded-full object-cover border-4 border-black shadow"
          />
          <span className="absolute bottom-0 right-0 bg-black text-white text-[10px] px-1.5 py-0.5 rounded-full">{completenessScore}%</span>
        </div>
        <div className="flex-1 text-center md:text-left space-y-1">
          <h1 className="text-2xl font-bold text-gray-800">Welcome back, {userData?.name || "Educator"} 👋</h1>
          <p className="text-gray-500 text-sm">{userData?.description || "No bio added yet — tell students about yourself."}</p>
          <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
            <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">{totalCourses} Courses</span>
            <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">{totalStudents} Students</span>
            <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">{publishedCourses} Published</span>
            {draftCourses > 0 && <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">{draftCourses} Draft</span>}
          </div>
        </div>
        {/* Quick Actions */}
        <div className="flex flex-col gap-2 min-w-[160px]">
          <button
            onClick={() => navigate("/createcourses")}
            className="flex items-center justify-center gap-2 bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition cursor-pointer"
          >
            <FaPlus size={12} /> Create Course
          </button>
          <button
            onClick={() => navigate("/courses")}
            className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition cursor-pointer"
          >
            <FaList size={12} /> My Courses
          </button>
          <button
            onClick={() => navigate("/editprofile")}
            className="flex items-center justify-center gap-2 bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm hover:bg-gray-200 transition cursor-pointer"
          >
            <FaEdit size={12} /> Edit Profile
          </button>
        </div>
      </div>

      {/* ── Stats Cards ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
          <div className="bg-black text-white p-3 rounded-lg"><FaBookOpen size={20} /></div>
          <div>
            <p className="text-xs text-gray-500">Total Courses</p>
            <p className="text-2xl font-bold text-gray-800">{totalCourses}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
          <div className="bg-black text-white p-3 rounded-lg"><FaUserGraduate size={20} /></div>
          <div>
            <p className="text-xs text-gray-500">Total Students</p>
            <p className="text-2xl font-bold text-gray-800">{totalStudents}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
          <div className="bg-black text-white p-3 rounded-lg"><FaRupeeSign size={20} /></div>
          <div>
            <p className="text-xs text-gray-500">Total Earnings</p>
            <p className="text-2xl font-bold text-gray-800">₹{totalEarnings.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
          <div className="bg-black text-white p-3 rounded-lg"><FaCheckCircle size={20} /></div>
          <div>
            <p className="text-xs text-gray-500">Published</p>
            <p className="text-2xl font-bold text-gray-800">{publishedCourses} <span className="text-sm font-normal text-gray-400">/ {totalCourses}</span></p>
          </div>
        </div>
      </div>

      {/* ── Top Performer + Profile Completeness ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Top Performing Course */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Top Performing Course</h2>
          {topCourse ? (
            <div className="flex items-center gap-4">
              <img src={topCourse.thumbnail || img} alt="" className="w-20 h-14 rounded-lg object-cover border border-gray-200" />
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{topCourse.title}</p>
                <p className="text-sm text-gray-500">{topCourse.enrolledStudents?.length || 0} students enrolled</p>
                <p className="text-sm text-green-600 font-medium">₹{((topCourse.price || 0) * (topCourse.enrolledStudents?.length || 0)).toLocaleString()} earned</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${topCourse.isPublished ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                {topCourse.isPublished ? "Published" : "Draft"}
              </span>
            </div>
          ) : (
            <p className="text-gray-400 text-sm">No courses yet. Create your first course!</p>
          )}
        </div>

        {/* Profile Completeness */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Profile Completeness — {completenessScore}%</h2>
          <div className="w-full bg-gray-100 rounded-full h-2 mb-4">
            <div className="bg-black h-2 rounded-full transition-all" style={{ width: `${completenessScore}%` }} />
          </div>
          <ul className="space-y-2">
            {completenessItems.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-sm">
                <span className={item.done ? "text-green-500" : "text-gray-300"}>●</span>
                <span className={item.done ? "text-gray-700" : "text-gray-400 line-through"}>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ── Course Table ── */}
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm p-6">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">All Courses</h2>
        {creatorCourseData?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-gray-500">
                  <th className="pb-3 pr-4">Course</th>
                  <th className="pb-3 pr-4">Students</th>
                  <th className="pb-3 pr-4">Lectures</th>
                  <th className="pb-3 pr-4">Price</th>
                  <th className="pb-3 pr-4">Earnings</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {creatorCourseData.map((course, i) => (
                  <tr key={i} className="border-b last:border-0 hover:bg-gray-50 transition">
                    <td className="py-3 pr-4 flex items-center gap-3">
                      <img src={course.thumbnail || img} alt="" className="w-12 h-9 rounded object-cover border border-gray-100" />
                      <span className="font-medium text-gray-800 max-w-[160px] truncate">{course.title}</span>
                    </td>
                    <td className="py-3 pr-4 text-gray-600">{course.enrolledStudents?.length || 0}</td>
                    <td className="py-3 pr-4 text-gray-600">{course.lectures?.length || 0}</td>
                    <td className="py-3 pr-4 text-gray-600">{course.price ? `₹${course.price}` : "—"}</td>
                    <td className="py-3 pr-4 text-green-600 font-medium">₹{((course.price || 0) * (course.enrolledStudents?.length || 0)).toLocaleString()}</td>
                    <td className="py-3 pr-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${course.isPublished ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {course.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-3">
                      <button onClick={() => navigate(`/addcourses/${course.id}`)} className="text-gray-500 hover:text-black transition cursor-pointer">
                        <FaEdit />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-10 text-gray-400">
            <p className="mb-3">You haven't created any courses yet.</p>
            <button onClick={() => navigate("/createcourses")} className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition cursor-pointer">
              Create your first course
            </button>
          </div>
        )}
      </div>

      {/* ── Charts ── */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Lectures per Course</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={lectureChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="Lectures" fill="#000" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Students per Course</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={enrollChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="Students" fill="#374151" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Earnings per Course</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={earningsChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip formatter={(val) => `₹${val.toLocaleString()}`} />
              <Bar dataKey="Earnings" fill="#6b7280" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

    </div>
  )
}

export default Dashboard
