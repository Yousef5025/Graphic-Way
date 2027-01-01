import React from 'react'
import UserNavbar from '../User_Components/UserNavbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'

function UserLayout() {
  return (
    <div className="page-layout">
      <UserNavbar/>
      <main className="page-content">
        <Outlet/>
      </main>
      <Footer/>
    </div>
  )
}

export default UserLayout
