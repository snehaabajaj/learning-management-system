import { useEffect } from "react"
import { serverUrl } from "../App"
import axios from "axios"
import { useDispatch } from "react-redux"
import { setUserData, setLoading } from "../redux/userSlice"
import { normalizeUser } from '../utils/courseData'

const useCurrentUser = () => {
    const dispatch = useDispatch()

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const result = await axios.get(serverUrl + "/api/user/currentuser", { withCredentials: true })
                dispatch(setUserData(normalizeUser(result.data)))
            } catch (error) {
                console.log(error)
                dispatch(setUserData(null))
            } finally {
                dispatch(setLoading(false))
            }
        }

        fetchUser()
    }, [dispatch])
}

export default useCurrentUser
