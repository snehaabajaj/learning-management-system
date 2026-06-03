import React from 'react'
import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { LiaUikit } from "react-icons/lia";
import { MdAppShortcut, MdGridView } from "react-icons/md";
import { FaHackerrank } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";
import { SiGoogledataproc } from "react-icons/si";
import { BsClipboardDataFill } from "react-icons/bs";
import { SiOpenaigym } from "react-icons/si";

const CATEGORIES = [
  { name: 'All', icon: MdGridView },
  { name: 'Web Development', icon: TbDeviceDesktopAnalytics },
  { name: 'UI UX Designing', icon: LiaUikit },
  { name: 'App Development', icon: MdAppShortcut },
  { name: 'Ethical Hacking', icon: FaHackerrank },
  { name: 'AI/ML', icon: TbBrandOpenai },
  { name: 'Data Science', icon: SiGoogledataproc },
  { name: 'Data Analytics', icon: BsClipboardDataFill },
  { name: 'AI Tools', icon: SiOpenaigym },
]

function ExploreCourses({ selectedCategory, setSelectedCategory }) {
  return (
    <div className='max-w-6xl mx-auto px-6 py-8'>
      <h2 className='text-xl font-bold text-gray-800 mb-5'>Browse by Category</h2>
      <div className='flex flex-wrap gap-3'>
        {CATEGORIES.map((category) => {
          const IconComponent = category.icon
          return (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer border ${
                selectedCategory === category.name
                  ? 'bg-black text-white border-black'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
              }`}
            >
              <IconComponent size={16} />
              {category.name}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ExploreCourses
