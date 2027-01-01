import UserNavbar from '../User_Components/UserNavbar'
import Footer from '../Components/Footer'
import { Outlet } from 'react-router-dom'

export default function GuestLayout() {
  return (
    <div className="page-layout">
      <UserNavbar />
      <main className="page-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
