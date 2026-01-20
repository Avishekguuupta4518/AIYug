import React, { useState } from 'react'
import { Scissors, Sparkles } from 'lucide-react'

const RemoveObject = () => {
  const [file, setFile] = useState(null)
  const [objectName, setObjectName] = useState('')
  const [processedImage, setProcessedImage] = useState(null)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
  }

  return (
    <div className='h-full w-full overflow-y-auto p-6 flex flex-wrap gap-6 text-slate-700'>

      {/* Left Column: Form */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-5 bg-white rounded-lg border border-gray-200'
      >
        {/* Header */}
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold'>Object Removal</h1>
        </div>
        {/* File Upload */}
        <p className='mt-6 text-sm font-medium'>Upload Image</p>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
          className='w-full p-2 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500 text-gray-600 cursor-pointer'
          required
        />
        <p className='text-xs text-gray-500 font-light mt-1'>
          Supports JPG, PNG, and other image formats
        </p>

        {/* Object Name */}
        <p className='mt-4 text-sm font-medium'>Object Name to Remove</p>
        <textarea
          type='text'
          value={objectName}
          onChange={(e) => setObjectName(e.target.value)}
          placeholder='e.g., watch or spoon (Only one object)'
          className='w-full p-2 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500'
          required
        />

        {/* Remove Object Button */}
        <button
          type='submit'
          className='w-full flex justify-center items-center gap-2 bg-linear-to-r from-[#3999ed] to-[#7e25de] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'
        >
          <Scissors className='w-5 h-5' />
          Remove Object
        </button>
      </form>
      {/* Right Column: Processed Image */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[400px] max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Scissors className='w-5 h-5 text-[#56a3ec]' />
          <h1 className='text-xl font-semibold'>Processed Image</h1>
        </div>

        <div className='flex-1 flex justify-center items-center mt-4'>
          {processedImage ? (
            <img
              src={processedImage}
              alt='Processed'
              className='max-h-[400px] rounded-md object-contain'
            />
          ) : (
            <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
              <Scissors className='w-9 h-9' />
              <p>Upload an image and click "Remove Object" to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RemoveObject
