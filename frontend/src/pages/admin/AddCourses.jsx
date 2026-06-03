import React, { useEffect, useRef, useState } from 'react'
import img from "../../assets/empty.jpg"
import { useNavigate, useParams } from 'react-router-dom';
import EducatorNav from '../../components/EducatorNav';
import { serverUrl } from '../../App';
import { MdEdit } from "react-icons/md";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { ClipLoader } from 'react-spinners';
import { setCourseData } from '../../redux/courseSlice';
import { normalizeCourse } from '../../utils/courseData';
import { notifyCourseDataChanged } from '../../utils/realtime';

const CATEGORIES = ['App Development', 'AI/ML', 'AI Tools', 'Data Science', 'Data Analytics', 'Ethical Hacking', 'UI UX Designing', 'Web Development', 'Others']
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

function AddCourses() {
  const navigate = useNavigate()
  const { courseId } = useParams()

  const [selectedCourse, setSelectedCourse] = useState(null)
  const [title, setTitle] = useState("")
  const [subTitle, setSubTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [level, setLevel] = useState("")
  const [price, setPrice] = useState("")
  const [isPublished, setIsPublished] = useState(false)
  const thumb = useRef()
  const [frontendImage, setFrontendImage] = useState(null)
  const [backendImage, setBackendImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const dispatch = useDispatch()
  const { courseData } = useSelector(state => state.course)

  useEffect(() => {
    if (selectedCourse) {
      setTitle(selectedCourse.title || "")
      setSubTitle(selectedCourse.subTitle || "")
      setDescription(selectedCourse.description || "")
      setCategory(selectedCourse.category || "")
      setLevel(selectedCourse.level || "")
      setPrice(selectedCourse.price || "")
      setFrontendImage(selectedCourse.thumbnail || img)
      setIsPublished(selectedCourse?.isPublished)
    }
  }, [selectedCourse])

  useEffect(() => {
    const controller = new AbortController()
    const fetch = async () => {
      try {
        const result = await axios.get(serverUrl + `/api/course/getcourse/${courseId}`, { withCredentials: true, signal: controller.signal })
        setSelectedCourse(result.data)
      } catch (error) {
        if (axios.isCancel(error) || error.name === 'CanceledError') return
        console.log(error)
      }
    }
    fetch()
    return () => controller.abort()
  }, [])

  const handleThumbnail = (e) => {
    const file = e.target.files[0]
    setBackendImage(file)
    setFrontendImage(URL.createObjectURL(file))
  }

  const editCourseHandler = async () => {
    setLoading(true)
    const formData = new FormData()
    formData.append("title", title)
    formData.append("subTitle", subTitle)
    formData.append("description", description)
    formData.append("category", category)
    formData.append("level", level)
    formData.append("price", price)
    formData.append("thumbnail", backendImage)
    formData.append("isPublished", isPublished)

    try {
      const result = await axios.post(`${serverUrl}/api/course/editcourse/${courseId}`, formData, { withCredentials: true })
      const updatedCourse = normalizeCourse(result.data)
      if (updatedCourse.isPublished) {
        const updatedCourses = courseData.map(c => String(c.id) === String(courseId) ? updatedCourse : c)
        if (!courseData.some(c => String(c.id) === String(courseId))) updatedCourses.push(updatedCourse)
        dispatch(setCourseData(updatedCourses))
      } else {
        dispatch(setCourseData(courseData.filter(c => String(c.id) !== String(courseId))))
      }
      notifyCourseDataChanged()
      navigate(`/courses`)
      toast.success("Course Updated")
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  const removeCourse = async () => {
    setLoading(true)
    try {
      await axios.delete(serverUrl + `/api/course/removecourse/${courseId}`, { withCredentials: true })
      toast.success("Course Deleted")
      dispatch(setCourseData(courseData.filter(c => String(c.id) !== String(courseId))))
      notifyCourseDataChanged()
      navigate("/courses")
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete failed")
    } finally {
      setLoading(false)
      setShowDeleteConfirm(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <EducatorNav />

      <div className="max-w-4xl mx-auto px-4 pt-24 pb-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Edit Course</h1>
            <p className="text-sm text-gray-500 mt-0.5">Update your course details and settings</p>
          </div>
          <div className="flex items-center gap-3">
            {/* Publish toggle */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">{isPublished ? 'Published' : 'Draft'}</span>
              <button
                type="button"
                onClick={() => setIsPublished(prev => !prev)}
                className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${isPublished ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isPublished ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
            <button
              onClick={() => navigate(`/createlecture/${selectedCourse?.id}`)}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer"
            >
              Manage Lectures →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left: Main Form */}
          <div className="lg:col-span-2 space-y-5">

            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Course Info</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="Course title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  value={subTitle}
                  onChange={e => setSubTitle(e.target.value)}
                  placeholder="Short tagline"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none h-28"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="What will students learn?"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option value="">Select</option>
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                    value={level}
                    onChange={e => setLevel(e.target.value)}
                  >
                    <option value="">Select</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (INR)</label>
                  <input
                    type="number"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                    placeholder="₹"
                  />
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="text-sm text-red-500 hover:text-red-700 transition cursor-pointer"
              >
                Delete course
              </button>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate("/courses")}
                  className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={editCourseHandler}
                  disabled={loading}
                  className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center gap-2"
                >
                  {loading ? <><ClipLoader size={16} color="white" /> Saving...</> : 'Save Changes'}
                </button>
              </div>
            </div>
          </div>

          {/* Right: Thumbnail */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Thumbnail</h2>
              <input type="file" ref={thumb} hidden accept="image/*" onChange={handleThumbnail} />
              <div
                onClick={() => thumb.current.click()}
                className="relative w-full aspect-video rounded-xl overflow-hidden border-2 border-dashed border-gray-300 hover:border-black transition cursor-pointer"
              >
                <img src={frontendImage || img} alt="" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30 opacity-0 hover:opacity-100 transition flex items-center justify-center">
                  <div className="bg-white text-black text-xs font-medium px-3 py-1.5 rounded-lg flex items-center gap-1">
                    <MdEdit size={14} /> Change
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 text-center">Click image to upload a new thumbnail</p>
            </div>

            {/* Course status card */}
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-3">
              <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</h2>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Visibility</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${isPublished ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {isPublished ? 'Published' : 'Draft'}
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {isPublished ? 'Students can find and enroll in this course.' : 'This course is hidden from students.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Delete confirmation modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full space-y-4">
            <h3 className="text-lg font-bold text-gray-800">Delete Course?</h3>
            <p className="text-sm text-gray-500">This will permanently delete the course and all its lectures. This action cannot be undone.</p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={removeCourse}
                disabled={loading}
                className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {loading ? <ClipLoader size={16} color="white" /> : 'Yes, Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AddCourses
