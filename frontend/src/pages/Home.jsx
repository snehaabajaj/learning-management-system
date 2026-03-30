import React, { useState } from 'react'
import Nav from '../components/Nav'
import Cardspage from '../components/Cardspage'
import ExploreCourses from '../components/ExploreCourses'
import ReviewPage from '../components/ReviewPage'
import Footer from '../components/Footer'
import { useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import img from '../assets/empty.jpg'
import { FaBookOpen, FaPlay } from 'react-icons/fa'
import { MdSchool } from 'react-icons/md'

function Home() {
  const navigate = useNavigate()
  const { userData } = useSelector(state => state.user)
  const { courseData } = useSelector(state => state.course)
  const [selectedCategory, setSelectedCategory] = useState('All')

  const enrolledCourses = userData?.enrolledCourses || []

  return (
    <div className='w-full overflow-hidden bg-gray-50'>
      <Nav />

      {/* ── Hero ── */}
      <div className='relative bg-gradient-to-br from-black via-gray-900 to-gray-800 pt-24 pb-28 px-6'>
        <div className='max-w-4xl mx-auto text-center space-y-5'>
          {userData && (
            <div className='flex items-center justify-center gap-2 mb-1'>
              <img
                src={userData.photoUrl || img}
                alt=""
                className='w-9 h-9 rounded-full object-cover border-2 border-white/30'
              />
              <span className='text-gray-400 text-sm'>
                Welcome back, <span className='text-white font-semibold'>{userData.name}</span>
              </span>
            </div>
          )}
          <h1 className='text-4xl md:text-6xl font-bold text-white leading-tight'>
            Grow Your Skills,<br />
            <span className='text-gray-400'>Advance Your Career</span>
          </h1>
          <p className='text-gray-400 text-base md:text-lg max-w-xl mx-auto'>
            Access expert-led courses in tech, AI, design and more. Learn at your own pace, from anywhere.
          </p>
          <div className='flex items-center justify-center gap-3 flex-wrap pt-2'>
            <button
              onClick={() => navigate('/allcourses')}
              className='bg-white text-black px-7 py-3 rounded-xl font-semibold hover:bg-gray-100 transition cursor-pointer text-sm'
            >
              Browse Courses
            </button>
            {enrolledCourses.length > 0 && (
              <button
                onClick={() => navigate('/enrolledcourses')}
                className='border border-white/20 text-white px-7 py-3 rounded-xl font-semibold hover:border-white/50 transition cursor-pointer text-sm flex items-center gap-2'
              >
                <FaPlay size={12} /> Continue Learning
              </button>
            )}
          </div>
        </div>

        {/* Floating Stats */}
        <div className='absolute -bottom-10 left-0 right-0 px-6'>
          <div className='max-w-2xl mx-auto grid grid-cols-3 gap-3'>
            <div className='bg-white rounded-2xl shadow-lg p-4 text-center border border-gray-100'>
              <p className='text-2xl font-bold text-gray-800'>{courseData.length}+</p>
              <p className='text-xs text-gray-500 mt-0.5'>Courses</p>
            </div>
            <div className='bg-white rounded-2xl shadow-lg p-4 text-center border border-gray-100'>
              <p className='text-2xl font-bold text-gray-800'>9</p>
              <p className='text-xs text-gray-500 mt-0.5'>Categories</p>
            </div>
            <div className='bg-white rounded-2xl shadow-lg p-4 text-center border border-gray-100'>
              <p className='text-2xl font-bold text-gray-800'>∞</p>
              <p className='text-xs text-gray-500 mt-0.5'>Lifetime Access</p>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer */}
      <div className='h-16' />

      {/* ── Continue Learning ── */}
      {enrolledCourses.length > 0 && (
        <div className='max-w-6xl mx-auto px-6 py-8'>
          <div className='flex items-center justify-between mb-5'>
            <div className='flex items-center gap-2'>
              <FaBookOpen className='text-gray-700' size={18} />
              <h2 className='text-xl font-bold text-gray-800'>Continue Learning</h2>
            </div>
            <button
              onClick={() => navigate('/enrolledcourses')}
              className='text-sm text-gray-500 hover:text-black transition cursor-pointer'
            >
              View all →
            </button>
          </div>
          <div className='flex gap-4 overflow-x-auto pb-2 scrollbar-hide'>
            {enrolledCourses.slice(0, 4).map((course, i) => (
              <div
                key={i}
                onClick={() => navigate(`/viewlecture/${course.id}`)}
                className='min-w-[230px] bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition group flex-shrink-0'
              >
                <div className='relative'>
                  <img
                    src={course.thumbnail || img}
                    alt=""
                    className='w-full h-28 object-cover group-hover:scale-105 transition duration-300'
                  />
                  <div className='absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center'>
                    <div className='w-9 h-9 bg-white rounded-full flex items-center justify-center'>
                      <FaPlay size={12} className='text-black ml-0.5' />
                    </div>
                  </div>
                </div>
                <div className='p-3'>
                  <p className='font-semibold text-gray-800 text-sm truncate'>{course.title}</p>
                  <p className='text-xs text-gray-400 mt-0.5'>{course.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Category Filter ── */}
      <ExploreCourses selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />

      {/* ── Course Grid ── */}
      <Cardspage selectedCategory={selectedCategory} />

      {/* ── Reviews ── */}
      <ReviewPage />

      <Footer />
    </div>
  )
}

export default Home
