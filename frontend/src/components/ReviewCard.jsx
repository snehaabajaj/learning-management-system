import React from "react";
import { FaStar, FaRegStar } from "react-icons/fa";
import img from "../assets/empty.jpg";

const ReviewCard = ({ text, name, image, rating, role }) => {
  return (
    <div className="bg-gray-50 border border-gray-100 p-5 rounded-2xl flex flex-col gap-3">
      {/* Stars */}
      <div className="flex items-center gap-0.5 text-yellow-400 text-sm">
        {Array(5).fill(0).map((_, i) => (
          i < rating ? <FaStar key={i} size={13} /> : <FaRegStar key={i} size={13} />
        ))}
      </div>

      {/* Review text */}
      <p className="text-gray-600 text-sm leading-relaxed line-clamp-4">{text}</p>

      {/* Reviewer */}
      <div className="flex items-center gap-3 pt-1 border-t border-gray-200 mt-auto">
        <img
          src={image || img}
          alt={name}
          className="w-9 h-9 rounded-full object-cover border border-gray-200"
        />
        <div>
          <h4 className="font-semibold text-gray-800 text-sm">{name}</h4>
          <p className="text-xs text-gray-400 capitalize">{role}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
