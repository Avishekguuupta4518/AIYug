import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/clerk-react'
import { Heart } from 'lucide-react'
import { dummyPublishedCreationData } from '../assets/assets'

const Community = () => {
  const [creations, setCreations] = useState([])
  const { user } = useUser()

  const fetchCreations = async () => {
    setCreations(dummyPublishedCreationData)
  }

  useEffect(() => {
    if (user) {
      fetchCreations()
    }
  }, [user])

  return (
    <div className='flex-1 h-full flex flex-col gap-4 p-6'>
      
      <h1 className='text-xl font-semibold'>Community Creations</h1>

      <div className='bg-white h-full w-full rounded-xl overflow-y-auto'>
        <div className='flex flex-wrap'>
          {creations.map((creation, index) => (
            <div
              key={index}
              className='relative group p-3 w-full sm:w-1/2 lg:w-1/3'
            >
              <img
                src={creation.content}
                alt='creation'
                className='w-full h-64 object-cover rounded-lg'
              />

              {/* Overlay */}
              <div className='absolute inset-3 flex flex-col justify-end
                p-3 rounded-lg opacity-0 group-hover:opacity-100
                transition bg-linear-to-b from-transparent to-black/80 text-white'
              >
                <p className='text-sm mb-2 line-clamp-2'>
                  {creation.prompt}
                </p>

                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-1'>
                    <Heart
                      className={`w-5 h-5 cursor-pointer transition
                        ${
                          user && creation.likes.includes(user.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-white hover:scale-110'
                        }`}
                    />
                    <span className='text-sm'>
                      {creation.likes.length}
                    </span>
                    
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Community
