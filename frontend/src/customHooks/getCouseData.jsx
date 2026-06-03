import axios from 'axios';
import { serverUrl } from '../App.jsx';
import { useDispatch } from 'react-redux';
import { setCourseData } from '../redux/courseSlice.js';
import { useEffect } from 'react';
import { normalizeCourseList } from '../utils/courseData.js';
import { subscribeToCourseDataChanges } from '../utils/realtime.js';

const useCourseData = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    const getAllPublishedCourse = async () => {
      try {
        const result = await axios.get(serverUrl + "/api/course/getpublishedcourses", { withCredentials: true })
        dispatch(setCourseData(normalizeCourseList(result.data)))
      } catch (error) {
        console.log(error)
      }
    }

    getAllPublishedCourse()
    const unsubscribe = subscribeToCourseDataChanges(getAllPublishedCourse)

    return unsubscribe
  }, [dispatch])
}

export default useCourseData
