import React from 'react'
import { createBrowserRouter, Navigate, RouterProvider } from 'react-router-dom'
import Home from './Components/Home'
import AdminLayout from './Layout/AdminLayout'
import GuestLayout from './Layout/GuestLayout'
import Index from './Admin_components/User/Index'
import Edit from './Admin_components/User/Edit'
import UserLayout from './Layout/UserLayout'
import Create from './Admin_components/User/Create'
import Dashboard from './Admin_components/Dashboard'
import Courses from './Admin_components/Courses/Courses'
import CoursesInfo from './Admin_components/Courses/CoursesInfo'
import CreateCourse from './Admin_components/Courses/CreateCourse'
import Lesson from './Admin_components/Courses/Lesson'
import Userinfo from './Admin_components/User/Userinfo'
import EditCourse from './Admin_components/Courses/EditCourse'
import UCourses from './User_Components/UCourses'
import AboutUs from './User_Components/About_us'
import ContactUs from './User_Components/Contact_us'
import UCoursesInfo from './User_Components/UCoursesInfo'
import ULesson from './User_Components/ULesson'
import Login from './Pages/Login'
import Register from './Pages/Register'
import ProtectedRoute from './auth/ProtectedRoute'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <GuestLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'courses', element: <UCourses /> },
      { path: 'about-us', element: <AboutUs /> },
      { path: 'contact-us', element: <ContactUs /> },
      { path: 'coursesinfo/:id', element: <UCoursesInfo /> },
    ],
  },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
  {
    element: <ProtectedRoute />,
    children: [{
      path: 'user',
      element: <UserLayout />,
      children: [
        { path: '', element: <Home /> },
        { path: 'courses', element: <UCourses /> },
        { path: 'about-us', element: <AboutUs /> },
        { path: 'contact-us', element: <ContactUs /> },
        { path: 'ucoursesinfo/:id', element: <UCoursesInfo /> },
        { path: 'ulesson/:courseId/:lessonId', element: <ULesson /> },
      ],
    }],
  },
  {
    element: <ProtectedRoute adminOnly />,
    children: [{
      path: 'admin',
      element: <AdminLayout />,
      children: [
        { path: '', element: <Home /> },
        { path: 'index', element: <Index /> },
        { path: 'userinfo', element: <Userinfo /> },
        { path: 'edit/:id', element: <Edit /> },
        { path: 'create', element: <Create /> },
        { path: 'dashboard', element: <Dashboard /> },
        { path: 'courses', element: <Courses /> },
        { path: 'coursesinfo/:id', element: <CoursesInfo /> },
        { path: 'createcourse', element: <CreateCourse /> },
        { path: 'editcourse/:id', element: <EditCourse /> },
        { path: 'lesson/:courseId', element: <Lesson /> },
      ],
    }],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

function App() {
  return <RouterProvider router={routes} />
}

export default App
