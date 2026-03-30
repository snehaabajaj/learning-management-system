import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { toast } from 'react-toastify'
import { setUserData } from '../redux/userSlice'
import { serverUrl } from '../App'
import logo from '../assets/logo.png'
import { MdDashboard, MdMenuBook } from 'react-icons/md'
import { FaUserCircle } from 'react-icons/fa'

function EducatorNav() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()
  const { userData } = useSelector(state => state.user)

  const handleLogout = async () => {
    try {
      await axios.get(serverUrl + '/api/auth/logout', { withCredentials: true })
      dispatch(setUserData(null))
      navigate('/login')
      toast.success('Logged out successfully')
    } catch (error) {
      toast.error('Logout failed, please try again')
    }
  }

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path + '/')

  return (
    <nav className="w-full h-[64px] fixed top-0 left-0 z-50 bg-white border-b border-gray-200 px-6 flex items-center justify-between shadow-sm">
      {/* Left: Logo + Links */}
      <div className="flex items-center gap-6">
        <img
          src={logo}
          alt="logo"
          className="w-10 h-10 rounded-md border border-gray-200 cursor-pointer"
          onClick={() => navigate('/dashboard')}
        />
        <button
          onClick={() => navigate('/dashboard')}
          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition cursor-pointer ${isActive('/dashboard') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <MdDashboard size={16} /> Dashboard
        </button>
        <button
          onClick={() => navigate('/courses')}
          className={`flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition cursor-pointer ${isActive('/courses') || isActive('/createcourses') || isActive('/addcourses') || isActive('/createlecture') || isActive('/editlecture') ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
        >
          <MdMenuBook size={16} /> Courses
        </button>
      </div>

      {/* Right: Profile + Logout */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 text-sm text-gray-700 hover:text-black transition cursor-pointer"
        >
          {userData?.photoUrl
            ? <img src={userData.photoUrl} className="w-8 h-8 rounded-full object-cover border border-gray-300" alt="" />
            : <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-medium">
                {userData?.name?.slice(0, 1).toUpperCase()}
              </div>
          }
          <span className="hidden sm:block">{userData?.name}</span>
        </button>
        <button
          onClick={handleLogout}
          className="text-sm px-3 py-1.5 bg-black text-white rounded-lg hover:bg-gray-800 transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}

export default EducatorNav
