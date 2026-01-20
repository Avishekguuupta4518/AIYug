import React, { useState } from 'react'
import { Edit, Sparkles } from 'lucide-react'

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: 'Short (500–800 words)' },
    { length: 1200, text: 'Medium (800–1200 words)' },
    { length: 1600, text: 'Long (1200+ words)' },
  ]

  const [selectedLength, setSelectedLength] = useState(articleLength[0])
  const [input, setInput] = useState("")

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    // TODO: call AI API to generate article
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
          <Sparkles className='w-6 h-6 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold'>Article Configuration</h1>
        </div>

        {/* Topic */}
        <p className='mt-6 text-sm font-medium'>Article Topic</p>
        <input
          type='text'
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className='w-full p-2 mt-2 outline-none text-sm rounded-md border border-gray-300 focus:ring-2 focus:ring-blue-500'
          placeholder='The future of artificial intelligence...'
          required
        />

        {/* Length */}
        <p className='mt-4 text-sm font-medium'>Article Length</p>
        <div className='flex flex-wrap gap-2 mt-2'>
          {articleLength.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedLength(item)}
              className={`px-4 py-1.5 text-sm rounded-full cursor-pointer border transition
                ${selectedLength.length === item.length
                  ? 'bg-blue-50 border-blue-500 text-blue-700'
                  : 'bg-gray-50 border-gray-300 hover:bg-gray-100'}
              `}
            >
              {item.text}
            </span>
          ))}
        </div>

        <button
          type='submit'
          className='w-full flex justify-center items-center gap-2 bg-gradient-to-r from-[#226BFF] to-[#65ADFF] text-white px-4 py-2 mt-6 text-sm rounded-lg cursor-pointer'
        >
          <Edit className="w-5 h-5" />
          Generate Article
        </button>
      </form>

      {/* Right Column */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[400px] max-h-[600px]'>
        <div className='flex items-center gap-3'>
          <Edit className='w-5 h-5 text-[#4A7AFF]' />
          <h1 className='text-xl font-semibold'>Generated Article</h1>
        </div>

        <div className='flex-1 flex justify-center items-center'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400'>
            <Edit className='w-9 h-9' />
            <p>Enter a topic and click "Generate Article" to get started</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WriteArticle
