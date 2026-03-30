import React from "react";
import { FaStar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const CourseCard = ({ thumbnail, title, category, price, id, reviews }) => {
  const navigate = useNavigate()

  const avgRating = (() => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / reviews.length).toFixed(1);
  })();

  return (
    <div
      onClick={() => navigate(`/viewcourse/${id}`)}
      className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group"
    >
      {/* Thumbnail */}
      <div className="overflow-hidden h-44 bg-gray-100">
        <img
          src={thumbnail || "https://via.placeholder.com/300x200?text=No+Thumbnail"}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 space-y-2">
        <span className="text-xs px-2.5 py-1 bg-gray-100 text-gray-500 rounded-full font-medium">
          {category}
        </span>
        <h2 className="text-sm font-semibold text-gray-900 leading-snug line-clamp-2">{title}</h2>
        <div className="flex items-center justify-between pt-1">
          <span className="font-bold text-gray-800">{price ? `₹${price}` : 'Free'}</span>
          <span className="flex items-center gap-1 text-sm text-gray-500">
            <FaStar className="text-yellow-400" size={13} />
            {avgRating > 0 ? avgRating : '—'}
            {reviews?.length > 0 && (
              <span className="text-xs text-gray-400">({reviews.length})</span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
