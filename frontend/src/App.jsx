import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import { ToastContainer } from 'react-toastify';
import ForgotPassword from './pages/ForgotPassword'
import getCurrentUser from './customHooks/getCurrentUser'
import { useSelector } from 'react-redux'
import Profile from './pages/Profile'
import EditProfile from './pages/EditProfile'
import Dashboard from './pages/admin/Dashboard'
import Courses from './pages/admin/Courses'
import AllCouses from './pages/AllCouses'
import AddCourses from './pages/admin/AddCourses'
import CreateCourse from './pages/admin/CreateCourse'
import CreateLecture from './pages/admin/CreateLecture'
import EditLecture from './pages/admin/EditLecture'

import getCouseData from './customHooks/getCouseData'
import ViewCourse from './pages/ViewCourse'
import PaymentSuccess from './pages/PaymentSuccess'
import ScrollToTop from './components/ScrollToTop'
import getCreatorCourseData from './customHooks/getCreatorCourseData'
import EnrolledCourse from './pages/EnrolledCourse'
import ViewLecture from './pages/ViewLecture'
import PaymentPage from './pages/PaymentPage'
import getAllReviews from './customHooks/getAllReviews'

export const serverUrl = ""

function App() {

  let { userData, loading } = useSelector(state => state.user)

  getCurrentUser()
  getCouseData()
  getCreatorCourseData()
  getAllReviews()

  if (loading) {
    return <div className='flex items-center justify-center h-screen'>Loading...</div>
  }

  return (
    <>

      <ToastContainer />
      <ScrollToTop />
      <Routes>
        {/* Root: redirect based on role */}
        <Route
          path='/'
          element={
            !userData
              ? <Navigate to="/login" />
              : userData.role === "educator"
                ? <Navigate to="/dashboard" />
                : <Home />
          }
        />

        <Route path='/login' element={!userData ? <Login /> : userData.role === "educator" ? <Navigate to="/dashboard" /> : <Navigate to="/" />} />
        <Route path='/signup' element={!userData ? <SignUp /> : userData.role === "educator" ? <Navigate to="/dashboard" /> : <Navigate to="/" />} />

        {/* Student routes */}
        <Route path='/profile' element={userData ? <Profile /> : <Navigate to="/login" />} />
        <Route path='/allcourses' element={userData ? <AllCouses /> : <Navigate to="/login" />} />
        <Route path='/viewcourse/:courseId' element={userData ? <ViewCourse /> : <Navigate to="/login" />} />
        <Route path='/editprofile' element={userData ? <EditProfile /> : <Navigate to="/login" />} />
        <Route path='/viewlecture/:courseId' element={userData ? <ViewLecture /> : <Navigate to="/login" />} />
        <Route
          path="/enrolledcourses"
          element={userData?.role === "student" ? <EnrolledCourse /> : <Navigate to="/" />}
        />

        {/* Educator routes */}
        <Route path='/dashboard' element={userData?.role === "educator" ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path='/courses' element={userData?.role === "educator" ? <Courses /> : <Navigate to="/login" />} />
        <Route path='/addcourses/:courseId' element={userData?.role === "educator" ? <AddCourses /> : <Navigate to="/login" />} />
        <Route path='/createcourses' element={userData?.role === "educator" ? <CreateCourse /> : <Navigate to="/login" />} />
        <Route path='/createlecture/:courseId' element={userData?.role === "educator" ? <CreateLecture /> : <Navigate to="/login" />} />
        <Route path='/editlecture/:courseId/:lectureId' element={userData?.role === "educator" ? <EditLecture /> : <Navigate to="/login" />} />

        <Route path='/payment/:courseId' element={userData ? <PaymentPage /> : <Navigate to="/login" />} />
        <Route path='/forgotpassword' element={<ForgotPassword />} />
        <Route path='/payment-success/:courseId' element={<PaymentSuccess />} />
      </Routes>

    </>

  )
}

export default App