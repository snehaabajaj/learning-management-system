import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { FaEdit, FaTrash, FaVideo, FaLock, FaUnlock } from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import EducatorNav from '../../components/EducatorNav';
import { toast } from 'react-toastify';
import { serverUrl } from '../../App';
import { ClipLoader } from 'react-spinners';
import { useDispatch, useSelector } from 'react-redux';
import { setLectureData } from '../../redux/lectureSlice';

function CreateLecture() {
    const navigate = useNavigate()
    const { courseId } = useParams()
    const [lectureTitle, setLectureTitle] = useState("")
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(true)
    const dispatch = useDispatch()
    const { lectureData } = useSelector(state => state.lecture)

    const createLectureHandler = async () => {
        if (!lectureTitle.trim()) return toast.error("Please enter a lecture title")
        setLoading(true)
        try {
            const result = await axios.post(serverUrl + `/api/course/createlecture/${courseId}`, { lectureTitle }, { withCredentials: true })
            dispatch(setLectureData([...lectureData, result.data.lecture]))
            toast.success("Lecture Created")
            setLectureTitle("")
        } catch (error) {
            toast.error(error.response?.data?.message || "Error creating lecture")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getLecture = async () => {
            try {
                const result = await axios.get(serverUrl + `/api/course/getcourselecture/${courseId}`, { withCredentials: true })
                dispatch(setLectureData(result.data.lectures))
            } catch (error) {
                toast.error(error.response?.data?.message || "Error fetching lectures")
            } finally {
                setFetching(false)
            }
        }
        getLecture()
    }, [])

    return (
        <div className="min-h-screen bg-gray-50">
            <EducatorNav />
            <div className="max-w-3xl mx-auto px-4 pt-24 pb-12">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Manage Lectures</h1>
                        <p className="text-sm text-gray-500 mt-0.5">{lectureData.length} lecture{lectureData.length !== 1 ? 's' : ''} in this course</p>
                    </div>
                    <button
                        onClick={() => navigate(`/addcourses/${courseId}`)}
                        className="text-sm border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                    >
                        ← Course Details
                    </button>
                </div>

                {/* Add lecture */}
                <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Add New Lecture</h2>
                    <div className="flex gap-3">
                        <input
                            type="text"
                            placeholder="e.g. Introduction to React Hooks"
                            className="flex-1 border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                            onChange={e => setLectureTitle(e.target.value)}
                            value={lectureTitle}
                            onKeyDown={e => e.key === 'Enter' && createLectureHandler()}
                        />
                        <button
                            className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center gap-2 whitespace-nowrap"
                            disabled={loading}
                            onClick={createLectureHandler}
                        >
                            {loading ? <ClipLoader size={16} color="white" /> : '+ Add Lecture'}
                        </button>
                    </div>
                </div>

                {/* Lecture summary */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Total Lectures</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{lectureData.length}</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Free Preview</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{lectureData.filter(lecture => lecture.isPreviewFree).length}</p>
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">With Video</p>
                        <p className="text-3xl font-bold text-gray-800 mt-2">{lectureData.filter(lecture => lecture.videoUrl).length}</p>
                    </div>
                </div>

                {/* Lecture list */}
                <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3">
                        <div>
                            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Lectures</h2>
                            <p className="text-xs text-gray-400 mt-1">You have added {lectureData.length} lecture{lectureData.length !== 1 ? 's' : ''} to this course.</p>
                        </div>
                    </div>

                    {fetching ? (
                        <div className="flex items-center justify-center py-16">
                            <ClipLoader size={30} color="black" />
                        </div>
                    ) : lectureData.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                            <FaVideo size={32} className="mb-3 opacity-30" />
                            <p className="text-sm">No lectures yet. Add your first one above.</p>
                        </div>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {lectureData.map((lecture, index) => (
                                <li
                                    key={index}
                                    onClick={() => navigate(`/editlecture/${courseId}/${lecture.id}`)}
                                    className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition cursor-pointer group"
                                >
                                    {/* Number */}
                                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-semibold text-gray-500 shrink-0">
                                        {index + 1}
                                    </div>

                                    {/* Title */}
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-800 truncate">{lecture.lectureTitle}</p>
                                        <p className="text-xs text-gray-400 mt-0.5">{lecture.videoUrl ? 'Video uploaded' : 'No video yet'}</p>
                                    </div>

                                    {/* Free badge */}
                                    {lecture.isPreviewFree
                                        ? <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2.5 py-1 rounded-full shrink-0">
                                            <FaUnlock size={10} /> Free
                                          </span>
                                        : <span className="flex items-center gap-1 text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full shrink-0">
                                            <FaLock size={10} /> Paid
                                          </span>
                                    }

                                    {/* Edit icon */}
                                    <FaEdit size={14} className="text-gray-300 group-hover:text-gray-500 transition shrink-0" />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    )
}

export default CreateLecture
