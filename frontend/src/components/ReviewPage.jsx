import React, { useEffect, useState } from 'react'
import ReviewCard from './ReviewCard'
import { useSelector } from 'react-redux';
import { FaStar } from 'react-icons/fa';

function ReviewPage() {
  const [latestReview, setLatestReview] = useState([]);
  const { allReview } = useSelector(state => state.review)

  useEffect(() => {
    setLatestReview(allReview.slice(0, 6));
  }, [allReview])

  if (latestReview.length === 0) return null;

  return (
    <div className='bg-white border-t border-gray-100 py-16 px-6'>
      <div className='max-w-6xl mx-auto'>
        <div className='flex items-center gap-2 mb-2'>
          <FaStar className='text-yellow-400' size={20} />
          <h2 className='text-xl font-bold text-gray-800'>What Students Say</h2>
        </div>
        <p className='text-sm text-gray-400 mb-8'>
          Real feedback from learners around the world.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'>
          {latestReview.map((item, index) => (
            <ReviewCard
              key={index}
              rating={item.rating}
              image={item.user?.photoUrl}
              text={item.comment}
              name={item.user?.name}
              role={item.user?.role}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ReviewPage
