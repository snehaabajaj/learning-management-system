import React from 'react'
import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { LiaUikit } from "react-icons/lia";
import { MdAppShortcut } from "react-icons/md";
import { FaHackerrank } from "react-icons/fa";
import { TbBrandOpenai } from "react-icons/tb";
import { SiGoogledataproc } from "react-icons/si";
import { BsClipboardDataFill } from "react-icons/bs";
import { SiOpenaigym } from "react-icons/si";
import { MdGridView } from "react-icons/md";

const CATEGORIES = [
  { name: 'All', Icon: MdGridView, color: 'bg-gray-100' },
  { name: 'Web Development', Icon: TbDeviceDesktopAnalytics, color: 'bg-purple-100' },
  { name: 'UI UX Designing', Icon: LiaUikit, color: 'bg-green-100' },
  { name: 'App Development', Icon: MdAppShortcut, color: 'bg-pink-100' },
  { name: 'Ethical Hacking', Icon: FaHackerrank, color: 'bg-purple-100' },
  { name: 'AI/ML', Icon: TbBrandOpenai, color: 'bg-green-100' },
  { name: 'Data Science', Icon: SiGoogledataproc, color: 'bg-pink-100' },
  { name: 'Data Analytics', Icon: BsClipboardDataFill, color: 'bg-purple-100' },
  { name: 'AI Tools', Icon: SiOpenaigym, color: 'bg-green-100' },
]

function ExploreCourses({ selectedCategory, setSelectedCategory }) {
  return (
    <div className='max-w-6xl mx-auto px-6 py-8'>
      <h2 className='text-xl font-bold text-gray-800 mb-5'>Browse by Category</h2>
      <div className='flex flex-wrap gap-3'>
        {CATEGORIES.map(({ name, Icon }) => (
          <button
            key={name}
            onClick={() => setSelectedCategory(name)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer border ${
              selectedCategory === name
                ? 'bg-black text-white border-black'
                : 'bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:bg-gray-50'
            }`}
          >
            <Icon size={16} />
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ExploreCourses
