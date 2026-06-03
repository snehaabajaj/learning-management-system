import React from "react";

function CertificateTemplate({
  studentName,
  courseName,
  completionDate,
  instructorName,
  certificateCode,
  logoSrc,
}) {
  return (
    <div className="w-full bg-white rounded-3xl overflow-hidden shadow-2xl relative">

      {/* Outer Border */}
      <div className="border-[16px] border-yellow-500 p-3">

        {/* Inner Border */}
        <div className="border-[4px] border-yellow-300 p-10 md:p-16 relative">

          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04]">
              <h1 className="text-[180px] font-black text-black select-none">
              	EduVerse Online
            </h1>
          </div>

          {/* Content */}
          <div className="relative z-10">

            {/* Logo */}
            <div className="flex justify-center">
              <img
                src={logoSrc}
                alt="logo"
                className="w-24 h-24 object-contain"
              />
            </div>

            {/* Heading */}
            <div className="text-center mt-6">
              <p className="uppercase tracking-[8px] text-gray-500 text-sm">
                Certificate of Completion
              </p>

              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mt-4 font-serif">
                Course Completion Certificate
              </h1>

              <p className="mt-6 text-gray-600 text-lg">
                This certificate is proudly presented to
              </p>

              {/* Student Name */}
              <h2 className="text-4xl md:text-6xl font-bold text-blue-700 mt-6 font-serif">
                {studentName}
              </h2>

              {/* Description */}
              <p className="mt-8 text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                for successfully completing the course
              </p>

              {/* Course Name */}
              <h3 className="text-3xl md:text-5xl font-semibold text-gray-800 mt-5">
                {courseName}
              </h3>
            </div>

            {/* Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 text-center">

              <div>
                <p className="text-gray-500 uppercase tracking-wider text-sm">
                  Completion Date
                </p>

                <p className="font-semibold text-lg text-gray-800 mt-2">
                  {completionDate}
                </p>
              </div>

              <div>
                <p className="text-gray-500 uppercase tracking-wider text-sm">
                  Certificate ID
                </p>

                <p className="font-semibold text-lg text-gray-800 mt-2 break-all">
                  {certificateCode}
                </p>
              </div>

              <div>
                <p className="text-gray-500 uppercase tracking-wider text-sm">
                  Organization
                </p>

                <p className="font-semibold text-lg text-gray-800 mt-2">
                  {instructorName}
                </p>
              </div>

            </div>

            {/* Signature Section */}
            <div className="flex justify-between items-end mt-20 gap-10">

              <div className="text-center flex-1">
                <div className="border-t-2 border-gray-700 w-52 mx-auto"></div>

                <p className="mt-3 font-semibold text-gray-800">
                  Instructor Signature
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  {instructorName}
                </p>
              </div>

              <div className="text-center flex-1">
                <div className="border-t-2 border-gray-700 w-52 mx-auto"></div>

                <p className="mt-3 font-semibold text-gray-800">
                  Authorized Signature
                </p>

                <p className="text-gray-500 text-sm mt-1">
                  EduVerse Online Administration
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default CertificateTemplate;