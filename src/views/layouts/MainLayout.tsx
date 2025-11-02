import { Outlet } from '@tanstack/react-router'
import SideBar from '../components/SideBar'
import '../../styles/mainLayout.css'


const MainLayout = () => {
  return (
    <div className="mainLayout">
      {/* Sidebar section */}
      <aside className="w-64 bg-gray-900 text-white p-4">
        <SideBar />
      </aside>

      {/* Main content section */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet /> {/* 👈 This will render Inbox / Archive etc */}
      </main>
      

    </div>
  )
}

export default MainLayout
