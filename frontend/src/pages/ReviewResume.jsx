import React, { useState } from 'react'
import { FileText, Sparkles, SearchCheck } from 'lucide-react'

const ResumeReview = () => {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    if (!file) {
      alert('Please upload a resume first')
      return
    }

    setLoading(true)

    // 🔧 Placeholder – hook your API here
    setTimeout(() => {
      setLoading(false)
    }, 1500)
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
          <Sparkles className='w-6 h-6 text-[#00DA83]' />
          <h1 className='text-xl font-semibold'>Resume Review</h1>
        </div>

        {/* Upload Resume */}
        <p className='mt-6 text-sm font-medium'>Upload Resume</p>
        <input
          type='file'
          accept='.pdf'
          onChange={(e) => setFile(e.target.files[0])}
          className='w-full p-2 mt-2 text-sm rounded-md border border-gray-300 cursor-pointer focus:ring-2 focus:ring-blue-500'
          required
        />

        <p className='text-xs text-gray-500 mt-1'>
          Supports PDF format only
        </p>

        {/* Submit Button */}
        <button
          type='submit'
          disabled={loading}
          className={`w-full flex justify-center items-center gap-2 px-4 py-2 mt-6
          text-sm rounded-lg text-white transition
          ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-gradient-to-r from-[#00DA83] to-[#00B76C]'
          }`}
        >
          <SearchCheck className='w-5 h-5' />
          {loading ? 'Reviewing Resume...' : 'Review Resume'}
        </button>
      </form>

      {/* Right Column */}
      <div className='w-full max-w-lg p-4 bg-white rounded-lg flex flex-col border border-gray-200 min-h-[400px]'>
        <div className='flex items-center gap-3'>
          <FileText className='w-5 h-5 text-[#00DA83]' />
          <h1 className='text-xl font-semibold'>Analysis Results</h1>
        </div>

        <div className='flex-1 flex justify-center items-center mt-4'>
          <div className='text-sm flex flex-col items-center gap-5 text-gray-400 text-center'>
            <FileText className='w-9 h-9' />
            <p>
              Upload a resume and click <br />
              <strong>“Review Resume”</strong> to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default ResumeReview
