import React from 'react'
import AdminNav from '../Admin_components/AdminNav'
import { Outlet } from 'react-router-dom'
import Footer from '../Components/Footer'


function Adminlayout() {
    return (
        <div className="page-layout">
        <AdminNav/>
        <main className="page-content">
            <Outlet/>
        </main>
        <Footer/>
        </div>
     
    )
}

export default Adminlayout
