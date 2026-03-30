import axios from 'axios'
import React, { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { serverUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import { toast } from 'react-toastify'
import { ClipLoader } from 'react-spinners'
import { useNavigate } from 'react-router-dom'
import { FaArrowLeftLong } from "react-icons/fa6";
import { MdEdit } from "react-icons/md";

function EditProfile() {
  let { userData } = useSelector(state => state.user)
  let [name, setName] = useState(userData.name || "")
  let [description, setDescription] = useState(userData.description || "")
  let [photoFile, setPhotoFile] = useState(null)
  let [previewPhoto, setPreviewPhoto] = useState(userData.photoUrl || null)
  let photoRef = useRef()
  let dispatch = useDispatch()
  let [loading, setLoading] = useState(false)
  let navigate = useNavigate()

  const handlePhotoChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setPhotoFile(file)
      setPreviewPhoto(URL.createObjectURL(file))
    }
  }

  const updateProfile = async () => {
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append("name", name)
      formData.append("description", description)
      if (photoFile) formData.append("photoUrl", photoFile)

      await axios.post(serverUrl + "/api/user/updateprofile", formData, { withCredentials: true })

      // Re-fetch full user (includes enrolledCourses) so Redux stays consistent
      const refreshed = await axios.get(serverUrl + "/api/user/currentuser", { withCredentials: true })
      dispatch(setUserData(refreshed.data))

      toast.success("Profile Updated Successfully")
      navigate(userData.role === "educator" ? "/dashboard" : "/profile")
      setLoading(false)
    } catch (error) {
      toast.error(error.response?.data?.message || "Profile update failed")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full relative">
        <FaArrowLeftLong className='absolute top-[5%] left-[5%] w-[22px] h-[22px] cursor-pointer' onClick={() => navigate(userData.role === "educator" ? "/dashboard" : "/profile")} />
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Edit Profile</h2>

        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Profile Photo */}
          <div className="flex flex-col items-center text-center">
            <div className="relative w-24 h-24 cursor-pointer" onClick={() => photoRef.current.click()}>
              {previewPhoto
                ? <img src={previewPhoto} alt="" className="w-24 h-24 rounded-full object-cover border-4 border-black" />
                : <div className='w-24 h-24 rounded-full text-white flex items-center justify-center text-[30px] border-2 bg-black border-white'>
                    {userData?.name.slice(0, 1).toUpperCase()}
                  </div>
              }
              <div className="absolute bottom-0 right-0 bg-black text-white rounded-full p-1">
                <MdEdit size={14} />
              </div>
            </div>
            <input type="file" ref={photoRef} hidden accept="image/*" onChange={handlePhotoChange} />
            <p className="text-xs text-gray-400 mt-2">Click photo to change</p>
          </div>


          {/* Name */}
          <div>
            <label className="text-sm font-medium text-gray-700">Full Name</label>
            <input
              type="text"
              name="name"

              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[black] placeholder:text-black"
              placeholder={userData.name}
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>

          {/* Email (read-only) */}
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"

              readOnly
              className="w-full mt-1 px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-gray-600 placeholder:text-black"
              placeholder={userData.email}
            />
          </div>



          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700">Description</label>
            <textarea
              name="description"

              className="w-full mt-1 px-4 py-2 border border-gray-300 rounded-md resize-none focus:ring-2 focus:ring-[black]"
              rows={3}
              placeholder="Tell us about yourself"
              onChange={(e) => setDescription(e.target.value)}
              value={description}
            />
          </div>

          {/* Save Button */}
          <button
            type="submit"
            className="w-full bg-[black] active:bg-[#454545] text-white py-2 rounded-md font-medium transition cursor-pointer" disabled={loading} onClick={updateProfile}
          >
            {loading ? <ClipLoader size={30} color='white' /> : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  )
}

export default EditProfile
