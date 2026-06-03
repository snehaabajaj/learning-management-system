import React from 'react';

function CourseProgressBar({ percentage = 0, completedLectures = 0, totalLectures = 0 }) {
  const pct = Math.max(0, Math.min(100, Number(percentage) || 0));

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">
          Progress: {completedLectures}/{totalLectures} lectures
        </span>
        <span className="text-sm font-semibold text-gray-900">{pct}%</span>
      </div>
      <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-black rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default CourseProgressBar;

