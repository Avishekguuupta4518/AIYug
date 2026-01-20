import React, { useState } from 'react'
import { Edit, Hash, Sparkles } from 'lucide-react'

const BlogTitles = () => {
  const blogCategories = [
    'General',
    'Technology',
    'Business',
    'Health',
    'Lifestyle',
    'Education',
    'Travel',
    'Food',
  ]

  const [selectedCategory, setSelectedCategory] = useState('General')
  const [input, setInput] = useState('')

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    // TODO: call AI API to generate blog titles
  }

  return (
    <div className='h-full w-full overflow-y-auto p-6 flex flex-wrap gap-6 text-slate-700'>

      {/* Left Column */}
      <form
        onSubmit={onSubmitHandler}
        className='w-full max-w-lg p-5 bg-white rounded-lg border border-gray-200'
      >
        {/* Header */}
        <div className='flex items-center gap-3'>
          <Sparkles className='w-6 h-6 text-[#8E37EB]' />
          <h1 className='text-xl font-semibold'>Blog Title Generator</h1>
        </div>

        {/* Topic */}
        <p className='mt-6 text-sm font-medium'>Blog Topic</p>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className='w-full p-2 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500'
          placeholder='Enter your blog topic...'
          required
        />

        {/* Category */}
        <p className='mt-4 text-sm font-medium'>Category</p>
        <div className='flex flex-wrap gap-2 mt-2'>
          {blogCategories.map((item) => (
            <span
              key={item}
              onClick={() => setSelectedCategory(item)}
              className={`px-4 py-1.5 text-sm rounded-full cursor-pointer border transition
                ${selectedCategory === item
                  ? 'bg-purple-50 border-purple-500 text-purple-700'
                  : 'bg-gray-50 border-gray-300 hover:bg-gray-100'
                }`}
            >
              {item}
            </span>
          ))}
        </div>

        {/* Generate Button */}
        <button
          type='submit'
          className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#C341F6] to-[#8E37EB] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'
        >
          <Hash className='w-5 h-5' />
          Generate Titles
        </button>
      </form>

      {/* Right Column */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[400px] max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Hash className='w-5 h-5 text-[#8E37EB]' />
          <h1 className='text-xl font-semibold'>Generated Titles</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <Hash className='w-9 h-9 '/>
            <p>Enter a topic and click "Generate Titles" to see blog title suggestions.</p>
          </div>
        </div>
      </div>

    </div>
  )
}

export default BlogTitles
