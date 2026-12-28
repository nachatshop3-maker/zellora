import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-ivory">
      <Sidebar />
      <main className="min-w-0 flex-1 overflow-x-hidden p-8">
        <Outlet />
      </main>
    </div>
  )
}
