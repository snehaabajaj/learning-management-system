import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { serverUrl } from '../../App'
import { toast } from 'react-toastify'
import { ClipLoader } from 'react-spinners'
import { useDispatch, useSelector } from 'react-redux'
import { setCourseData, setCreatorCourseData } from '../../redux/courseSlice'
import EducatorNav from '../../components/EducatorNav'
import { MdEdit } from 'react-icons/md'
import { FaCheck } from 'react-icons/fa'
import { normalizeCourse } from '../../utils/courseData'
import { notifyCourseDataChanged } from '../../utils/realtime'

const CATEGORIES = ['App Development', 'AI/ML', 'AI Tools', 'Data Science', 'Data Analytics', 'Ethical Hacking', 'UI UX Designing', 'Web Development', 'Others']
const LEVELS = ['Beginner', 'Intermediate', 'Advanced']

function CreateCourse() {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { creatorCourseData, courseData } = useSelector(state => state.course)

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [courseId, setCourseId] = useState(null)

  // Step 1
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')

  // Step 2
  const [subTitle, setSubTitle] = useState('')
  const [description, setDescription] = useState('')
  const [level, setLevel] = useState('')
  const [price, setPrice] = useState('')
  const [thumbnail, setThumbnail] = useState(null)
  const [thumbnailPreview, setThumbnailPreview] = useState(null)
  const [isPublished, setIsPublished] = useState(false)
  const thumbRef = useRef()

  // Step 3
  const [lectures, setLectures] = useState([])
  const [lectureTitle, setLectureTitle] = useState('')
  const [videoFile, setVideoFile] = useState(null)
  const [isPreviewFree, setIsPreviewFree] = useState(false)
  const [uploadingLecture, setUploadingLecture] = useState(false)

  const handleStep1Next = () => {
    if (!title.trim()) return toast.error('Course title is required')
    if (!category) return toast.error('Please select a category')
    setStep(2)
  }

  const handleStep2Next = async () => {
    setLoading(true)
    try {
      const createRes = await axios.post(serverUrl + '/api/course/create', { title, category }, { withCredentials: true })
      const id = createRes.data.id
      setCourseId(id)

      const formData = new FormData()
      formData.append('title', title)
      formData.append('subTitle', subTitle)
      formData.append('description', description)
      formData.append('category', category)
      formData.append('level', level)
      formData.append('price', price)
      formData.append('isPublished', isPublished)
      if (thumbnail) formData.append('thumbnail', thumbnail)

      const editRes = await axios.post(serverUrl + `/api/course/editcourse/${id}`, formData, { withCredentials: true })
      const createdCourse = normalizeCourse(editRes.data)
      dispatch(setCreatorCourseData([...creatorCourseData, createdCourse]))
      if (createdCourse.isPublished) {
        dispatch(setCourseData([...courseData, createdCourse]))
      }
      notifyCourseDataChanged()

      setStep(3)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error saving course')
    }
    setLoading(false)
  }

  const handleAddLecture = async () => {
    if (!lectureTitle.trim()) return toast.error('Lecture title is required')
    if (!videoFile) return toast.error('Please select a video file')

    setUploadingLecture(true)
    try {
      const createRes = await axios.post(serverUrl + `/api/course/createlecture/${courseId}`, { lectureTitle }, { withCredentials: true })
      const lectureId = createRes.data.lecture.id

      const formData = new FormData()
      formData.append('lectureTitle', lectureTitle)
      formData.append('videoUrl', videoFile)
      formData.append('isPreviewFree', isPreviewFree)
      const editRes = await axios.post(serverUrl + `/api/course/editlecture/${lectureId}`, formData, { withCredentials: true })

      setLectures(prev => [...prev, { ...editRes.data, lectureTitle, isPreviewFree }])
      setLectureTitle('')
      setVideoFile(null)
      setIsPreviewFree(false)
      toast.success('Lecture added')
    } catch (error) {
      const msg = error.response?.data?.message || error.message || 'Error adding lecture'
      toast.error(msg)
    }
    setUploadingLecture(false)
  }

  const handleFinish = () => {
    toast.success('Course created successfully!')
    navigate('/courses')
  }

  const steps = ['Basic Info', 'Details', 'Lectures']

  return (
    <div className="min-h-screen bg-gray-50">
      <EducatorNav />
      <div className="max-w-2xl mx-auto px-4 pt-24 pb-12">

        {/* Step Indicator */}
        <div className="flex items-center justify-center mb-10">
          {steps.map((label, i) => {
            const s = i + 1
            return (
              <React.Fragment key={s}>
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-all ${
                    step > s ? 'bg-black border-black text-white' :
                    step === s ? 'bg-black border-black text-white' :
                    'bg-white border-gray-300 text-gray-400'
                  }`}>
                    {step > s ? <FaCheck size={13} /> : s}
                  </div>
                  <span className={`text-xs font-medium ${step >= s ? 'text-black' : 'text-gray-400'}`}>{label}</span>
                </div>
                {i < 2 && <div className={`h-[2px] w-20 mx-2 mb-4 rounded transition-all ${step > s ? 'bg-black' : 'bg-gray-200'}`} />}
              </React.Fragment>
            )
          })}
        </div>

        {/* ── Step 1: Basic Info ── */}
        {step === 1 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Basic Information</h2>
              <p className="text-sm text-gray-500 mt-1">Start with a title and category for your course.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course Title *</label>
                <input
                  type="text"
                  placeholder="e.g. Complete React Bootcamp"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  <option value="">Select a category</option>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <button onClick={handleStep1Next} className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer">
                Next →
              </button>
            </div>
          </div>
        )}

        {/* ── Step 2: Details ── */}
        {step === 2 && (
          <div className="bg-white rounded-2xl shadow-sm p-8 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-gray-800">Course Details</h2>
              <p className="text-sm text-gray-500 mt-1">Add more information to make your course stand out.</p>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                <input
                  type="text"
                  placeholder="A short tagline for your course"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  value={subTitle}
                  onChange={e => setSubTitle(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  placeholder="Describe what students will learn..."
                  rows={4}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                  <select
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-black"
                    value={level}
                    onChange={e => setLevel(e.target.value)}
                  >
                    <option value="">Select level</option>
                    {LEVELS.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Price (INR)</label>
                  <input
                    type="number"
                    placeholder="₹"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                    value={price}
                    onChange={e => setPrice(e.target.value === '' ? '' : String(Math.trunc(Number(e.target.value))))}
                  />
                </div>
              </div>

              {/* Thumbnail */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Thumbnail</label>
                <input type="file" ref={thumbRef} hidden accept="image/*" onChange={e => {
                  const file = e.target.files[0]
                  if (file) { setThumbnail(file); setThumbnailPreview(URL.createObjectURL(file)) }
                }} />
                <div
                  onClick={() => thumbRef.current.click()}
                  className="relative w-full h-44 border-2 border-dashed border-gray-300 rounded-xl overflow-hidden cursor-pointer hover:border-black transition flex items-center justify-center"
                >
                  {thumbnailPreview
                    ? <img src={thumbnailPreview} className="w-full h-full object-cover" alt="thumbnail" />
                    : <div className="text-center text-gray-400">
                        <p className="text-sm">Click to upload thumbnail</p>
                        <p className="text-xs mt-1">PNG, JPG recommended</p>
                      </div>
                  }
                  {thumbnailPreview && (
                    <div className="absolute top-2 right-2 bg-black text-white p-1 rounded-full">
                      <MdEdit size={14} />
                    </div>
                  )}
                </div>
              </div>

              {/* Publish toggle */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <p className="text-sm font-medium text-gray-700">Publish immediately</p>
                  <p className="text-xs text-gray-400 mt-0.5">Students can find and enroll right away</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsPublished(prev => !prev)}
                  className={`w-12 h-6 rounded-full transition-all relative cursor-pointer ${isPublished ? 'bg-black' : 'bg-gray-300'}`}
                >
                  <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isPublished ? 'left-7' : 'left-1'}`} />
                </button>
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button onClick={() => setStep(1)} className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition cursor-pointer">
                ← Back
              </button>
              <button onClick={handleStep2Next} disabled={loading} className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center gap-2">
                {loading ? <><ClipLoader size={16} color="white" /> Saving...</> : 'Save & Continue →'}
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Lectures ── */}
        {step === 3 && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl shadow-sm p-8 space-y-5">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Add Lectures</h2>
                <p className="text-sm text-gray-500 mt-1">Upload your video lectures. You can always add more later from the Courses page.</p>
              </div>

              {/* Add lecture form */}
              <div className="space-y-3 p-5 bg-gray-50 rounded-xl border border-gray-200">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lecture Title *</label>
                  <input
                    type="text"
                    placeholder="e.g. Introduction to React Hooks"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                    value={lectureTitle}
                    onChange={e => setLectureTitle(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Video File *</label>
                  <input
                    type="file"
                    accept="video/*"
                    key={lectures.length}
                    className="w-full border border-gray-300 rounded-lg p-2 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-black file:text-white file:text-sm hover:file:bg-gray-800 cursor-pointer"
                    onChange={e => setVideoFile(e.target.files[0])}
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    className="accent-black"
                    checked={isPreviewFree}
                    onChange={() => setIsPreviewFree(prev => !prev)}
                  />
                  Free preview for students
                </label>
                <button
                  onClick={handleAddLecture}
                  disabled={uploadingLecture}
                  className="w-full bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {uploadingLecture ? <><ClipLoader size={16} color="white" /> Uploading video...</> : '+ Add Lecture'}
                </button>
              </div>

              {/* Lecture list */}
              {lectures.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{lectures.length} lecture{lectures.length > 1 ? 's' : ''} added</p>
                  {lectures.map((lec, i) => (
                    <div key={i} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-4 py-3">
                      <span className="text-sm text-gray-800 font-medium">Lecture {i + 1}: {lec.lectureTitle}</span>
                      {lec.isPreviewFree && <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Free Preview</span>}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex justify-between">
              <button onClick={() => setStep(2)} className="border border-gray-300 text-gray-700 px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition cursor-pointer">
                ← Back
              </button>
              <button onClick={handleFinish} className="bg-black text-white px-6 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer">
                {lectures.length === 0 ? 'Skip & Finish' : 'Finish →'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default CreateCourse
