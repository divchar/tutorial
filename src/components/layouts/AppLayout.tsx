import { Outlet } from '@tanstack/react-router'

import Header from '../Header'

export default function AppLayout() {
  return (
    <div>
      <Header />
      <div className="max-w-7xl mx-auto p-4">
        <Outlet />
      </div>
    </div>
  )
}
