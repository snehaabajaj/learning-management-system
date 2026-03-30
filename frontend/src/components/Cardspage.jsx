import React from 'react'
import Card from "./Card.jsx"
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaBookOpen } from 'react-icons/fa';

function Cardspage({ selectedCategory }) {
  const { courseData } = useSelector(state => state.course)
  const navigate = useNavigate()

  const filtered = selectedCategory === 'All'
    ? courseData
    : courseData.filter(c => c.category === selectedCategory)

  const displayed = filtered.slice(0, 6)

  return (
    <div className='max-w-6xl mx-auto px-6 pb-16'>
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h2 className='text-xl font-bold text-gray-800'>
            {selectedCategory === 'All' ? 'Popular Courses' : selectedCategory}
          </h2>
          <p className='text-sm text-gray-400 mt-0.5'>
            {filtered.length} course{filtered.length !== 1 ? 's' : ''} available
          </p>
        </div>
        {filtered.length > 6 && (
          <button
            onClick={() => navigate('/allcourses')}
            className='text-sm text-gray-500 hover:text-black transition cursor-pointer'
          >
            View all →
          </button>
        )}
      </div>

      {displayed.length > 0 ? (
        <>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {displayed.map((item, index) => (
              <Card
                key={index}
                id={item.id}
                thumbnail={item.thumbnail}
                title={item.title}
                price={item.price}
                category={item.category}
                reviews={item.reviews}
              />
            ))}
          </div>
          <div className='flex justify-center mt-10'>
            <button
              onClick={() => navigate('/allcourses')}
              className='bg-black text-white px-8 py-3 rounded-xl text-sm font-medium hover:bg-gray-800 transition cursor-pointer'
            >
              View All Courses
            </button>
          </div>
        </>
      ) : (
        <div className='flex flex-col items-center justify-center py-20 text-gray-400'>
          <FaBookOpen size={36} className='mb-4 opacity-20' />
          <p className='text-sm mb-4'>No courses found in this category.</p>
          <button
            onClick={() => navigate('/allcourses')}
            className='text-sm text-black underline cursor-pointer'
          >
            Browse all courses
          </button>
        </div>
      )}
    </div>
  )
}

export default Cardspage
