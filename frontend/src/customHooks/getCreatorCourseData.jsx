import { useEffect } from 'react'
import { serverUrl } from '../App'
import axios from 'axios'
import { setCreatorCourseData } from '../redux/courseSlice'
import { useDispatch, useSelector } from 'react-redux'
import { toast } from 'react-toastify'
import { normalizeCourseList } from '../utils/courseData'

const useCreatorCourseData = () => {
  const dispatch = useDispatch()
  const { userData } = useSelector(state => state.user)

  useEffect(() => {
    const getCreatorData = async () => {
      if (!userData || userData.role !== "educator") return
      try {
        const result = await axios.get(serverUrl + "/api/course/getcreatorcourses", { withCredentials: true })
        dispatch(setCreatorCourseData(normalizeCourseList(result.data)))
      } catch (error) {
        console.log(error)
        toast.error(error.response?.data?.message || 'Error fetching creator courses')
      }
    }

    getCreatorData()
  }, [dispatch, userData])
}

export default useCreatorCourseData
