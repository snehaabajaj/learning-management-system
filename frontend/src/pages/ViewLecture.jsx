import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { FaLock, FaPlayCircle } from 'react-icons/fa';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { serverUrl } from '../App';
import { ClipLoader } from 'react-spinners';
import { toast } from 'react-toastify';
import { normalizeCourse } from '../utils/courseData';
import CourseProgressBar from '../components/CourseProgressBar.jsx';
import CertificateBadge from './CertificateBadge.jsx';

function ViewLecture() {
  const { courseId } = useParams();
  const { courseData } = useSelector((state) => state.course);
  const { userData } = useSelector((state) => state.user);
  const { courseProgressById } = useSelector((state) => state.progress);

  const fallbackCourse = courseData?.find((course) => String(course.id) === String(courseId));
  const [selectedCourse, setSelectedCourse] = useState(fallbackCourse || null);
  const [selectedLecture, setSelectedLecture] = useState(fallbackCourse?.lectures?.[0] || null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const courseCreator = userData?.id === selectedCourse?.creatorId ? userData : null;

  const courseProgress = courseProgressById?.[courseId] || null;
  const [localProgress, setLocalProgress] = useState(null);

  useEffect(() => {
    // if redux has it, prefer redux; else local
  }, []);

  const effectiveProgress = courseProgress || localProgress;
  const effectivePct = effectiveProgress?.percentage || 0;

  const completedLectureIdsSet = useMemo(() => {
    const ids = effectiveProgress?.completedLectureIds || [];
    return new Set(ids.map(String));
  }, [effectiveProgress]);

  const fetchLectures = async () => {
    const result = await axios.get(`${serverUrl}/api/course/getcourselecture/${courseId}`, { withCredentials: true });
    const normalizedCourse = normalizeCourse(result.data);
    setSelectedCourse(normalizedCourse);
    setSelectedLecture(normalizedCourse.lectures?.[0] || null);
  };

  const fetchProgress = async () => {
    const res = await axios.get(`${serverUrl}/api/progress/course/${courseId}`, { withCredentials: true });
    return res.data;
  };

  const [certificate, setCertificate] = useState(null);

  const fetchCertificate = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/certificates/${courseId}`, { withCredentials: true });
      setCertificate(res.data?.certificate || null);
    } catch {
      setCertificate(null);
    }
  };

  const ensureCertificateIssued = async () => {
    try {
      const res = await axios.post(`${serverUrl}/api/certificates/issue/${courseId}`, {}, { withCredentials: true });
      setCertificate(res.data?.certificate || null);
    } catch (err) {
      const msg = err?.response?.data?.message;
      if (msg && !String(msg).toLowerCase().includes('not completed')) {
        toast.error(msg);
      }
    }
  };

  useEffect(() => {
    const run = async () => {
      try {
        await fetchLectures();
      } catch (error) {
        toast.error(error.response?.data?.message || 'Error loading course lectures');
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  useEffect(() => {
    const run = async () => {
      try {
        if (!courseId) return;
        const data = await fetchProgress();
        setLocalProgress(data);
      } catch (err) {
        void err;
      }
    };
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, selectedCourse?.id]);

  useEffect(() => {
    if (!courseId) return;
    void fetchCertificate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  // Load certificate automatically only when we already have 100%.
  useEffect(() => {
    if (effectiveProgress?.percentage === 100 && !certificate) {
      void ensureCertificateIssued();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveProgress?.percentage]);

  const markCompleted = async (lectureId) => {
    try {
      await axios.post(`${serverUrl}/api/progress/lecture/${lectureId}`, { isCompleted: true }, { withCredentials: true });

      // refetch progress
      const data = await fetchProgress();
      setLocalProgress(data);

      // Do NOT redirect automatically. Certificate buttons will appear.
      if (data?.percentage === 100) {
        // Optional: attempt issuance in background so the user may click immediately.
        await ensureCertificateIssued();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update progress');
    }
  };

  useEffect(() => {
    if (loading) setLoading(false);
  }, [loading]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ClipLoader size={30} color="black" />
      </div>
    );
  }

  const hasPreviewOnlyAccess = selectedCourse && !selectedCourse.hasFullAccess;

  const showGenerateCertificate = effectiveProgress?.percentage === 100 && !certificate;
  const showViewCertificate = effectiveProgress?.percentage === 100 && !!certificate;

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-2/3 bg-white rounded-2xl shadow-md p-6 border border-gray-200">
        <div className="mb-6">
          <h1 className="text-2xl font-bold flex items-center justify-start gap-[20px] text-gray-800">
            <FaArrowLeftLong className="text-black w-[22px] h-[22px] cursor-pointer" onClick={() => navigate('/')} />
            {selectedCourse?.title}
          </h1>
          <div className="mt-2 flex gap-4 text-sm text-gray-500 font-medium">
            <span>Category: {selectedCourse?.category}</span>
            <span>Level: {selectedCourse?.level}</span>
          </div>
          {hasPreviewOnlyAccess && (
            <p className="mt-3 text-sm text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
              You are viewing preview lectures only. Enroll in this course to unlock the full content.
            </p>
          )}

          {effectiveProgress && (
            <div className="mt-4">
              <CourseProgressBar
                percentage={effectivePct}
                completedLectures={effectiveProgress.completedLectures}
                totalLectures={effectiveProgress.totalLectures}
              />

              {effectiveProgress?.percentage === 100 && <CertificateBadge certificate={certificate} />}

              {showGenerateCertificate && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={async () => {
                  await ensureCertificateIssued();
                      // fetch updated certificate, then navigate to it
                      navigate(`/certificate/${courseId}`);

                    }}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                    title="Generate your certificate"
                  >
                    Generate Certificate
                  </button>
                </div>
              )}

              {showViewCertificate && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/certificate/${courseId}`)}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                  >
                    View Certificate
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="aspect-video bg-black rounded-xl overflow-hidden mb-4 border border-gray-300">
          {selectedLecture?.videoUrl ? (
            <video
              src={selectedLecture.videoUrl}
              controls
              className="w-full h-full object-cover"
              crossOrigin="anonymous"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-white">Select a lecture to start watching</div>
          )}
        </div>

        <div className="mt-2 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">{selectedLecture?.lectureTitle}</h2>
          </div>

          {selectedLecture && (
            <button
              onClick={() => markCompleted(selectedLecture.id)}
              disabled={hasPreviewOnlyAccess}
              className={`px-4 py-2 rounded-lg border transition text-sm font-semibold ${
                hasPreviewOnlyAccess
                  ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                  : completedLectureIdsSet.has(String(selectedLecture.id))
                    ? 'bg-green-600 text-white border-green-600 cursor-default'
                    : 'bg-black text-white border-black hover:bg-gray-800'
              }`}
              title={hasPreviewOnlyAccess ? 'Enroll to unlock progress tracking' : 'Mark as completed'}
            >
              {completedLectureIdsSet.has(String(selectedLecture?.id)) ? 'Completed' : 'Mark Complete'}
            </button>
          )}
        </div>
      </div>

      <div className="w-full md:w-1/3 bg-white rounded-2xl shadow-md p-6 border border-gray-200 h-fit">
        <h2 className="text-xl font-bold mb-4 text-gray-800">All Lectures</h2>
        <div className="flex flex-col gap-3 mb-6">
          {selectedCourse?.lectures?.length > 0 ? (
            selectedCourse.lectures.map((lecture) => (
              <button
                key={lecture.id}
                onClick={() => setSelectedLecture(lecture)}
                className={`flex items-center justify-between p-3 rounded-lg border transition text-left ${
                  selectedLecture?.id === lecture.id
                    ? 'bg-gray-200 border-gray-500'
                    : 'hover:bg-gray-50 border-gray-300'
                }`}
              >
                <div>
                  <h4 className="text-sm font-semibold text-gray-800">{lecture.lectureTitle}</h4>
                  {completedLectureIdsSet.has(String(lecture.id)) && <span className="text-xs text-green-600 font-medium">Completed</span>}
                </div>
                {lecture.isPreviewFree ? <FaPlayCircle className="text-black text-xl" /> : <FaLock className="text-black text-xl" />}
              </button>
            ))
          ) : (
            <p className="text-gray-500">No lectures available.</p>
          )}
        </div>

        {courseCreator && (
          <div className="mt-4 border-t pt-4">
            <h3 className="text-md font-semibold text-gray-700 mb-3">Instructor</h3>
            <div className="flex items-center gap-4">
              <img
                src={courseCreator.photoUrl || '/default-avatar.png'}
                alt="Instructor"
                className="w-14 h-14 rounded-full object-cover border"
              />
              <div>
                <h4 className="text-base font-medium text-gray-800">{courseCreator.name}</h4>
                <p className="text-sm text-gray-600">{courseCreator.description || 'No bio available.'}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewLecture;

