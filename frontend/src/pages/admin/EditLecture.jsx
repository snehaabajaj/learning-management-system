import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import EducatorNav from '../../components/EducatorNav'
import { serverUrl } from '../../App'
import { setLectureData } from '../../redux/lectureSlice'
import { toast } from 'react-toastify'
import { ClipLoader } from 'react-spinners'
import { FaVideo } from 'react-icons/fa'

function EditLecture() {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [fetching, setFetching] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
    const { courseId, lectureId } = useParams()
    const { lectureData } = useSelector(state => state.lecture)
    const dispatch = useDispatch()
    const selectedLecture = lectureData.find(lecture => String(lecture.id) === String(lectureId))
    const [videoUrl, setVideoUrl] = useState(null)
    const [lectureTitle, setLectureTitle] = useState(selectedLecture?.lectureTitle || "")
    const [isPreviewFree, setIsPreviewFree] = useState(selectedLecture?.isPreviewFree || false)
    const [videoPreviewUrl, setVideoPreviewUrl] = useState(selectedLecture?.videoUrl || "")

    useEffect(() => {
        if (!selectedLecture) return
        setLectureTitle(selectedLecture.lectureTitle || "")
        setIsPreviewFree(Boolean(selectedLecture.isPreviewFree))
        if (!videoUrl) {
            setVideoPreviewUrl(selectedLecture.videoUrl || "")
        }
    }, [selectedLecture, videoUrl])

    useEffect(() => {
        if (!videoUrl) return
        const objectUrl = URL.createObjectURL(videoUrl)
        setVideoPreviewUrl(objectUrl)

        return () => URL.revokeObjectURL(objectUrl)
    }, [videoUrl])

    useEffect(() => {
        if (selectedLecture) return

        const getLecture = async () => {
            setFetching(true)
            try {
                const result = await axios.get(serverUrl + `/api/course/getcourselecture/${courseId}`, { withCredentials: true })
                dispatch(setLectureData(result.data.lectures || []))
            } catch (error) {
                toast.error(error.response?.data?.message || "Error fetching lecture")
            } finally {
                setFetching(false)
            }
        }

        getLecture()
    }, [courseId, dispatch, selectedLecture])

    const editLecture = async () => {
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append("lectureTitle", lectureTitle)
            if (videoUrl) {
                formData.append("videoUrl", videoUrl)
            }
            formData.append("isPreviewFree", isPreviewFree)
            const result = await axios.post(serverUrl + `/api/course/editlecture/${lectureId}`, formData, { withCredentials: true })
            const updatedLectures = lectureData.map(l => String(l.id) === String(lectureId) ? result.data : l)
            dispatch(setLectureData(updatedLectures))
            toast.success("Lecture Updated")
            navigate(`/createlecture/${courseId}`)
        } catch (error) {
            toast.error(error.response?.data?.message || "Error updating lecture")
        } finally {
            setLoading(false)
        }
    }

    const removeLecture = async () => {
        setDeleting(true)
        try {
            await axios.delete(serverUrl + `/api/course/removelecture/${lectureId}`, { withCredentials: true })
            dispatch(setLectureData(lectureData.filter(l => String(l.id) !== String(lectureId))))
            toast.success("Lecture Removed")
            navigate(`/createlecture/${courseId}`)
        } catch {
            toast.error("Error removing lecture")
        } finally {
            setDeleting(false)
            setShowDeleteConfirm(false)
        }
    }

    if (fetching && !selectedLecture) {
        return (
            <div className="min-h-screen bg-gray-50">
                <EducatorNav />
                <div className="max-w-2xl mx-auto px-4 pt-24 pb-12 flex items-center justify-center">
                    <ClipLoader size={30} color="black" />
                </div>
            </div>
        )
    }

    if (!selectedLecture) {
        return (
            <div className="min-h-screen bg-gray-50">
                <EducatorNav />
                <div className="max-w-2xl mx-auto px-4 pt-24 pb-12">
                    <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                        <h1 className="text-2xl font-bold text-gray-800">Lecture not found</h1>
                        <p className="text-sm text-gray-500">This lecture could not be loaded. Please go back to the lecture list and try again.</p>
                        <button
                            onClick={() => navigate(`/createlecture/${courseId}`)}
                            className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition cursor-pointer"
                        >
                            ← All Lectures
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <EducatorNav />
            <div className="max-w-2xl mx-auto px-4 pt-24 pb-12">

                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Edit Lecture</h1>
                        <p className="text-sm text-gray-500 mt-0.5 truncate max-w-xs">{selectedLecture?.lectureTitle}</p>
                    </div>
                    <button
                        onClick={() => navigate(`/createlecture/${courseId}`)}
                        className="text-sm border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition cursor-pointer"
                    >
                        ← All Lectures
                    </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-6 space-y-6">

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Lecture Title</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                            value={lectureTitle}
                            onChange={e => setLectureTitle(e.target.value)}
                        />
                    </div>

                    {/* Video upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Video File</label>
                        {selectedLecture?.videoUrl && (
                            <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg mb-2">
                                <FaVideo size={12} />
                                <span>Video already uploaded — select a new file to replace it</span>
                            </div>
                        )}
                        {videoPreviewUrl && (
                            <div className="mb-3 overflow-hidden rounded-xl border border-gray-200 bg-black">
                                <video
                                    src={videoPreviewUrl}
                                    controls
                                    className="w-full max-h-80"
                                >
                                    Your browser does not support the video tag.
                                </video>
                            </div>
                        )}
                        <input
                            type="file"
                            accept="video/*"
                            className="w-full border border-gray-300 rounded-lg p-2.5 text-sm file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-black file:text-white file:text-sm hover:file:bg-gray-800 cursor-pointer"
                            onChange={e => setVideoUrl(e.target.files[0])}
                        />
                        <p className="text-xs text-gray-400 mt-1">MP4 or WEBM, max 100MB</p>
                    </div>

                    {/* Free preview toggle */}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div>
                            <p className="text-sm font-medium text-gray-700">Free Preview</p>
                            <p className="text-xs text-gray-400 mt-0.5">Students can watch this without enrolling</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setIsPreviewFree(prev => !prev)}
                            className={`w-11 h-6 rounded-full transition-all relative cursor-pointer ${isPreviewFree ? 'bg-black' : 'bg-gray-300'}`}
                        >
                            <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-all ${isPreviewFree ? 'left-6' : 'left-1'}`} />
                        </button>
                    </div>

                    {/* Upload progress */}
                    {loading && (
                        <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-50 px-4 py-3 rounded-lg">
                            <ClipLoader size={14} color="black" />
                            <span>Uploading video, please wait...</span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex items-center justify-between pt-2">
                        <button
                            onClick={() => setShowDeleteConfirm(true)}
                            className="text-sm text-red-500 hover:text-red-700 transition cursor-pointer"
                        >
                            Delete lecture
                        </button>
                        <div className="flex gap-3">
                            <button
                                onClick={() => navigate(`/createlecture/${courseId}`)}
                                className="border border-gray-300 text-gray-700 px-5 py-2 rounded-lg text-sm hover:bg-gray-50 transition cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={editLecture}
                                disabled={loading}
                                className="bg-black text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center gap-2"
                            >
                                {loading ? <><ClipLoader size={14} color="white" /> Saving...</> : 'Save Changes'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Delete confirmation modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
                    <div className="bg-white rounded-2xl shadow-xl p-6 max-w-sm w-full space-y-4">
                        <h3 className="text-lg font-bold text-gray-800">Delete Lecture?</h3>
                        <p className="text-sm text-gray-500">This will permanently delete this lecture and its video. This cannot be undone.</p>
                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={() => setShowDeleteConfirm(false)}
                                className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm hover:bg-gray-50 transition cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={removeLecture}
                                disabled={deleting}
                                className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                            >
                                {deleting ? <ClipLoader size={14} color="white" /> : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default EditLecture
