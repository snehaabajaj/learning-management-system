import React, { useEffect, useMemo, useRef, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import html2canvas from 'html2canvas-pro';
import { jsPDF } from 'jspdf';

import { serverUrl } from '../App';
import CertificateTemplate from '../components/CertificateTemplate';

const logoPng = '/logo.png';

function ViewCertificate() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [certificate, setCertificate] = useState(null);

  const [course, setCourse] = useState(null);
  const [studentName, setStudentName] = useState('');
  const [instructorName, setInstructorName] = useState('');

  const certificateRef = useRef(null);

  const completionDate = useMemo(() => {
    if (!certificate?.issuedAt) return null;
    return new Date(certificate.issuedAt).toLocaleDateString();
  }, [certificate?.issuedAt]);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);

        const certRes = await axios.get(`${serverUrl}/api/certificates/${courseId}`, {
          withCredentials: true,
        });

        const cert = certRes.data?.certificate || null;
        setCertificate(cert);

        if (!cert) return;

        const courseRes = await axios.get(
          `${serverUrl}/api/course/getcourselecture/${courseId}`,
          { withCredentials: true }
        );

        setCourse({
          title: courseRes.data?.title || 'Course',
          creatorId: courseRes.data?.creatorId,
        });

        // Student name
        const userRes = await axios.get(`${serverUrl}/api/user/getuser/${cert.userId}`, {
          withCredentials: true,
        });
        setStudentName(userRes.data?.name || 'Student');

        // Instructor/Organization name
        const creatorId = courseRes.data?.creatorId;
        if (creatorId) {
          try {
            const creatorRes = await axios.get(`${serverUrl}/api/user/getuser/${creatorId}`, {
              withCredentials: true,
            });
            setInstructorName(creatorRes.data?.name || 'Instructor / Organization');
          } catch {
            setInstructorName('Instructor / Organization');
          }
        } else {
          setInstructorName('Instructor / Organization');
        }
      } catch {
        setCertificate(null);
        setInstructorName('Instructor / Organization');
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [courseId]);

  const downloadPdf = async () => {
    let toastId = null;
    try {
      if (!certificateRef.current || !certificate) return;

      toastId = toast.info('Generating your PDF... Please wait.', { autoClose: false });

      const root = certificateRef.current;

      const canvas = await html2canvas(root, {
        backgroundColor: '#ffffff',
        scale: 2.5,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'pt',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight, undefined, 'FAST');

      const fileName = `course-completion-${certificate.courseId}-${certificate.certificateCode}.pdf`;
      pdf.save(fileName);

      toast.dismiss(toastId);
      toast.success('Certificate downloaded successfully!');
    } catch (err) {
      if (toastId) toast.dismiss(toastId);
      console.error('PDF Download error:', err);
      toast.error(`Failed to download certificate: ${err.message || err}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <ClipLoader size={30} color="black" />
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <FaArrowLeftLong
          className="w-[22px] h-[22px] cursor-pointer"
          onClick={() => navigate('/enrolledcourses')}
        />
        <div className="mt-6 text-center">
          <p className="text-gray-700 font-semibold">Certificate not available yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <FaArrowLeftLong
        className="w-[22px] h-[22px] cursor-pointer"
        onClick={() => navigate('/enrolledcourses')}
      />

      <div className="max-w-5xl mx-auto mt-8">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Your Certificate</h2>
            <p className="text-sm text-gray-500 mt-1">
              Preview and download your completion certificate as a high-quality PDF.
            </p>
          </div>

          <button
            type="button"
            onClick={() => void downloadPdf()}
            className="px-5 py-2 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition"
          >
            Download Certificate (PDF)
          </button>
        </div>

        <div className="animate-[fadeInUp_420ms_ease-out]">
          <div ref={certificateRef} className="bg-transparent p-2 md:p-0">
            <CertificateTemplate
              studentName={studentName}
              courseName={course?.title}
              completionDate={completionDate}
              instructorName={instructorName}
              certificateCode={certificate?.certificateCode}
              issuedAt={certificate?.issuedAt}
              logoSrc={logoPng}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewCertificate;

