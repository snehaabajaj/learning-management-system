import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FaCheckCircle } from 'react-icons/fa'

export default function PaymentSuccess() {
  const navigate = useNavigate()
  const { courseId } = useParams()

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 max-w-md w-full text-center space-y-5">
        <div className="flex justify-center">
          <FaCheckCircle size={56} className="text-green-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-800">Payment Successful!</h1>
        <p className="text-gray-500 text-sm">
          You're now enrolled. Start learning right away!
        </p>
        <div className="flex flex-col gap-3 pt-2">
          <button
            onClick={() => navigate(`/viewlecture/${courseId}`)}
            className="bg-black text-white py-3 rounded-xl text-sm font-semibold hover:bg-gray-800 transition cursor-pointer"
          >
            Start Learning →
          </button>
          <button
            onClick={() => navigate('/enrolledcourses')}
            className="border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition cursor-pointer"
          >
            My Courses
          </button>
        </div>
      </div>
    </div>
  )
}
