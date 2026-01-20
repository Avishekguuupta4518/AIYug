import React from 'react'
import { useClerk, useUser, Protect } from '@clerk/clerk-react'
import { Eraser, FileText, Hash, House, Image, LogOut, Scissors, SquarePen, Users } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/ai', label: 'Dashboard', Icon: House },
  { to: '/ai/write-article', label: 'Write Articles', Icon: SquarePen },
  { to: '/ai/blog-titles', label: 'Blog Titles', Icon: Hash },
  { to: '/ai/generate-images', label: 'Generate Image', Icon: Image },
  { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
  { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
  { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
  { to: '/ai/community', label: 'Community', Icon: Users },
]

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser()
  const { signOut, openUserProfile } = useClerk()

  return (
    <div
      className={`
        w-60 bg-white border-r border-gray-200 flex flex-col justify-between
        h-screen fixed top-0 left-0 z-50
        transform transition-transform duration-300 ease-in-out
        ${sidebar ? 'translate-x-0' : '-translate-x-full'}
        sm:translate-x-0 sm:relative sm:h-auto
      `}
    >
      {/* Top section: User + Navigation */}
      <div className='my-7 w-full flex flex-col items-center gap-6'>
        {/* User Info */}
        <img
          src={user?.imageUrl || 'https://via.placeholder.com/80'}
          alt={user?.fullName}
          className='w-20 h-20 rounded-full mx-auto'
        />
        <h1 className='text-center font-medium'>{user?.fullName}</h1>

        {/* Navigation Links */}
        <nav className='w-full flex flex-col gap-2 mt-4 px-2'>
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/ai'}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-md transition-colors
                 ${isActive ? 'bg-linear-to-r from-[#3C81F6] to-[#9234EA] text-white' : 'text-gray-700 hover:bg-gray-100'}`
              }
            >
              <Icon className='w-5 h-5' />
              <span className='font-medium'>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom section: Profile / Sign Out */}
      <div className='w-full border-t border-gray-200 p-4 flex items-center justify-between'>
        <div
          onClick={openUserProfile}
          className='flex gap-3 items-center cursor-pointer'
        >
          <img
            src={user?.imageUrl || 'https://via.placeholder.com/40'}
            alt={user?.fullName}
            className='w-10 h-10 rounded-full'
          />
          <div className='flex flex-col'>
            <h1 className='text-sm font-medium'>{user?.fullName}</h1>
            <p className='text-xs text-gray-500'>
              <Protect plan='premium' fallback="Free">Premium</Protect> Plan
            </p>
          </div>
        </div>
        <LogOut
          onClick={signOut}
          className='w-6 h-6 text-gray-400 hover:text-gray-700 cursor-pointer transition'
        />
      </div>
    </div>
  )
}

export default Sidebar
