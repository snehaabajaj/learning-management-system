import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import axios from 'axios'
import { serverUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import { toast } from 'react-toastify'
import { ClipLoader } from 'react-spinners'
import { FaLock, FaCreditCard } from 'react-icons/fa'
import img from '../assets/empty.jpg'

function PaymentPage() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { courseData } = useSelector(state => state.course)
  const course = courseData.find(c => String(c.id) === String(courseId))

  const [cardNumber, setCardNumber] = useState('')
  const [cardName, setCardName] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvv, setCvv] = useState('')
  const [loading, setLoading] = useState(false)

  const formatCardNumber = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  const handlePay = async () => {
    if (!cardName.trim()) return toast.error("Enter cardholder name")
    if (cardNumber.replace(/\s/g, '').length < 16) return toast.error("Enter a valid 16-digit card number")
    if (expiry.length < 5) return toast.error("Enter a valid expiry date")
    if (cvv.length < 3) return toast.error("Enter a valid CVV")

    setLoading(true)
    try {
      await axios.post(`${serverUrl}/api/payment/purchase`, { courseId }, { withCredentials: true })
      // Refresh user data so enrolledCourses updates everywhere
      const userResult = await axios.get(`${serverUrl}/api/user/currentuser`, { withCredentials: true })
      dispatch(setUserData(userResult.data))
      navigate(`/payment-success/${courseId}`)
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment failed")
    } finally {
      setLoading(false)
    }
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Course not found.</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Order Summary */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Order Summary</h2>
          <div className="flex gap-4 items-start">
            <img
              src={course.thumbnail || img}
              alt=""
              className="w-20 h-14 rounded-lg object-cover border border-gray-100 flex-shrink-0"
            />
            <div>
              <p className="font-semibold text-gray-800 text-sm leading-snug">{course.title}</p>
              <p className="text-xs text-gray-400 mt-1">{course.category}</p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Course price</span>
              <span>₹{course.price}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax</span>
              <span>₹0</span>
            </div>
            <div className="flex justify-between font-bold text-gray-800 text-base pt-2 border-t border-gray-100">
              <span>Total</span>
              <span>₹{course.price}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400 pt-2">
            <FaLock size={11} />
            <span>Secure checkout · Lifetime access after purchase</span>
          </div>
        </div>

        {/* Payment Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
          <div className="flex items-center gap-2">
            <FaCreditCard size={18} className="text-gray-700" />
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Payment Details</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cardholder Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={cardName}
                onChange={e => setCardName(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
              <input
                type="text"
                placeholder="1234 5678 9012 3456"
                value={cardNumber}
                onChange={e => setCardNumber(formatCardNumber(e.target.value))}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black tracking-widest"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={e => setExpiry(formatExpiry(e.target.value))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                <input
                  type="password"
                  placeholder="•••"
                  maxLength={4}
                  value={cvv}
                  onChange={e => setCvv(e.target.value.replace(/\D/g, ''))}
                  className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                />
              </div>
            </div>
          </div>

          <div className="pt-2 space-y-3">
            <button
              onClick={handlePay}
              disabled={loading}
              className="w-full bg-black text-white py-3 rounded-xl font-semibold text-sm hover:bg-gray-800 transition cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? <><ClipLoader size={16} color="white" /> Processing...</> : `Pay ₹${course.price}`}
            </button>
            <button
              onClick={() => navigate(-1)}
              className="w-full border border-gray-200 text-gray-600 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default PaymentPage
