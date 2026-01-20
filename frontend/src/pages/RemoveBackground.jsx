import React, { useState } from 'react'
import { Eraser, Sparkles } from 'lucide-react'

const RemoveBackground = () => {
  const [file, setFile] = useState(null)
  const [processedImage, setProcessedImage] = useState(null)

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    if (!file) return alert("Please upload an image first!")
    // TODO: Call your background removal API here
    // For now, just showing the uploaded image as a placeholder
    const reader = new FileReader()
    reader.onloadend = () => setProcessedImage(reader.result)
    reader.readAsDataURL(file)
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
          <Sparkles className='w-6 h-6 text-[#FF4938]' />
          <h1 className='text-xl font-semibold'>Background Removal</h1>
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

        {/* Remove Background Button */}
        <button
          type='submit'
          className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#F6AB41] to-[#FF4938] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'
        >
          <Eraser className='w-5 h-5' />
          Remove Background
        </button>
      </form>

      {/* Right Column: Processed Image */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[400px] max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Eraser className='w-5 h-5 text-[#FF4938]' />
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
              <Eraser className='w-9 h-9' />
              <p>Upload an image and click "Remove Background" to get started.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default RemoveBackground
