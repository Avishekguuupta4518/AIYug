import React, { useEffect, useState } from 'react'
import { Gem, Sparkles } from 'lucide-react'
import { Protect } from '@clerk/clerk-react'
import { dummyCreationData } from '../assets/assets'
import CreationItem from '../components/CreationItem'

const Dashboard = () => {
  const [creations, setCreations] = useState([])

  const getDashboardData = async () => {
    // Later: replace with API call
    setCreations(dummyCreationData)
  }

  useEffect(() => {
    getDashboardData()
  }, [])

  return (
    <div className='h-full w-full overflow-y-auto p-6 bg-gray-50'>
      
      {/* KPI Cards */}
      <div className='flex gap-4 flex-wrap'>
        
        {/* Total Creations */}
        <div className='w-72 p-5 bg-white rounded-xl border border-gray-200 flex justify-between items-center'>
          <div>
            <p className='text-sm text-gray-500'>Total Creations</p>
            <h2 className='text-3xl font-semibold text-gray-800'>
              {creations.length}
            </h2>
          </div>

          <div className='w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center'>
            <Sparkles className='w-5 h-5 text-white' />
          </div>
        </div>

        {/* Active Plan */}
        <div className='w-72 p-5 bg-white rounded-xl border border-gray-200 flex justify-between items-center'>
          <div>
            <p className='text-sm text-gray-500'>Active Plan</p>
            <h2 className='text-2xl font-semibold text-gray-800'>
              <Protect condition={{ role: 'premium' }} fallback="Free">
                Premium
              </Protect>
            </h2>
          </div>

          <div className='w-10 h-10 rounded-lg bg-gradient-to-r from-[#FF61C5] to-[#9E53EE] flex items-center justify-center'>
            <Gem className='w-5 h-5 text-white' />
          </div>
        </div>

      </div>

      <div className='space-y-3'>
        <p className='mt-6 mb-4'>Recent Creations</p>
        {
          creations.map((item)=> <CreationItem key={item.id} item={item}/>)
        }
      </div>
    </div>
  )
}

export default Dashboard
