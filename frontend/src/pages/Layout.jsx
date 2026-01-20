import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { Menu, X, Brain } from 'lucide-react'
import { useUser, SignIn } from '@clerk/clerk-react'
import Sidebar from '../components/Sidebar'

const Layout = () => {
  const navigate = useNavigate()
  const [sidebar, setSidebar] = useState(false)
  const { user } = useUser()

  if (!user) {
    return <SignIn path='/sign-in' routing='path' signUpUrl='/sign-up' />
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      
      {/* Navbar */}
      <nav className='fixed top-0 left-0 right-0 z-40 h-16
        flex items-center justify-between
        px-4 sm:px-20 xl:px-32
        bg-white border-b border-gray-200'
      >
        {/* Brand */}
        <div
          onClick={() => navigate('/')}
          className='flex items-center gap-2 cursor-pointer'
        >
          <Brain className='w-8 h-8 text-blue-500' />
          <span className='font-bold text-xl sm:text-2xl text-blue-500'>
            AIYug
          </span>
        </div>

        {/* Mobile menu toggle */}
        <div className='sm:hidden cursor-pointer'>
          {sidebar ? (
            <X
              className='w-6 h-6 text-gray-600'
              onClick={() => setSidebar(false)}
            />
          ) : (
            <Menu
              className='w-6 h-6 text-gray-600'
              onClick={() => setSidebar(true)}
            />
          )}
        </div>
      </nav>

      {/* Body */}
      <div className='flex pt-16'>
        
        {/* Sidebar */}
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

        {/* Page content */}
        <main className='flex-1 px-4 sm:px-8 xl:px-16 py-6'>
          <Outlet />
        </main>

      </div>
    </div>
  )
}

export default Layout
