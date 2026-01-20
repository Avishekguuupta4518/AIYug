import React from 'react'
import { Mail, Facebook, Twitter, Linkedin, Github, Brain } from 'lucide-react'

const Footer = () => {
  return (
     <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500">
            <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6">
            
        {/* Logo & description */}
        <div className="md:max-w-sm flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-blue-500" />
            <span className="font-bold text-xl sm:text-2xl text-blue-500">AIYug</span>
          </div>
          <p className="text-gray-600 text-sm">
            AIYug provides cutting-edge AI tools to create, enhance, and optimize content effortlessly. 
            Transform your workflow with AI-driven solutions designed for creators and businesses alike.
          </p>

          {/* Social icons */}
          <div className="flex gap-4 mt-2">
            <a href="#" className="hover:text-blue-500"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-blue-500"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-blue-500"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="hover:text-blue-500"><Github className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Links */}
        <div className="flex-1 flex flex-wrap gap-20 md:justify-end">
          <div>
            <h2 className="font-semibold mb-4 text-gray-800">Company</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-blue-500">Home</a></li>
              <li><a href="#" className="hover:text-blue-500">About us</a></li>
              <li><a href="#" className="hover:text-blue-500">Contact us</a></li>
              <li><a href="#" className="hover:text-blue-500">Privacy policy</a></li>
            </ul>
          </div>

          <div>
            <h2 className="font-semibold mb-4 text-gray-800">Products</h2>
            <ul className="text-sm space-y-2">
              <li><a href="#" className="hover:text-blue-500">AI Writing Tools</a></li>
              <li><a href="#" className="hover:text-blue-500">Image Generator</a></li>
              <li><a href="#" className="hover:text-blue-500">Resume Reviewer</a></li>
              <li><a href="#" className="hover:text-blue-500">Community</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="md:max-w-sm mt-6 md:mt-0">
          <h2 className="font-semibold mb-4 text-gray-800">Subscribe to our newsletter</h2>
          <p className="text-sm text-gray-600 mb-3">
            Get the latest AI updates, tutorials, and tips delivered straight to your inbox weekly.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none w-full h-10 px-3 rounded text-sm"
            />
            <button className="bg-blue-500 text-white px-4 rounded h-10 text-sm hover:bg-blue-600 flex items-center gap-1">
              <Mail className="w-4 h-4" /> Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <p className="pt-6 text-center text-xs md:text-sm text-gray-500">
        © 2026 <span className="font-semibold text-blue-500">AIYug</span>. All Rights Reserved.
      </p>
    </footer>
  )
}

export default Footer
