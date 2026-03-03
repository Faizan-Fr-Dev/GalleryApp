import React from "react"

const About = () => {
  return (
<>
<nav className="flex items-center justify-between px-8 py-4 bg-amber-500">
        <h1 className="text-2xl font-bold text-black">GalleryApp</h1>

        <ul className="flex gap-6 text-black font-bold">
          <li>
            <a href="/" className="transition-all duration-300 ease-in-out hover:text-white">
              Home
            </a>
          </li>
          <li>
            <a href="/about" className="transition-all duration-300 ease-in-out hover:text-white">
              About
            </a>
          </li>
          <li>
            <a href="/Gallery" className="transition-all duration-300 ease-in-out hover:text-white">
              Gallery
            </a>
          </li>
          <li>
            <a href="/contact" className="transition-all duration-300 ease-in-out hover:text-white">
              Contact
            </a>
          </li>
        </ul>
      </nav>



    <div className="min-h-screen bg-black text-white px-6 py-16">
      
      {/* Heading */}
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-amber-500 mb-4">
          About GalleryApp
        </h1>
        <p className="text-gray-400 text-lg">
          A simple and elegant image gallery built with React and Tailwind CSS.
        </p>
      </div>

      {/* Content Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Text */}
        <div>
          <h2 className="text-2xl font-bold mb-4">What is GalleryApp?</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            GalleryApp is a modern web application that fetches high-quality
            images from the Picsum API and displays them in a clean and
            responsive layout. The goal of this project is to practice working
            with APIs, React hooks, and modern UI design.
          </p>

          <p className="text-gray-300 leading-relaxed mb-4">
            This application focuses on simplicity, performance, and a smooth
            user experience. Pagination allows users to browse images easily
            without overwhelming the interface.
          </p>

          <p className="text-gray-300 leading-relaxed">
            GalleryApp is perfect for learning how real-world React
            applications are structured and how data is managed efficiently.
          </p>
        </div>

        {/* Features */}
        <div className="bg-zinc-900 rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4 text-amber-500">
            Key Features
          </h3>
          <ul className="space-y-3 text-gray-300">
            <li>✔ Fetch images from a public API</li>
            <li>✔ Responsive image gallery layout</li>
            <li>✔ Pagination with Next & Previous buttons</li>
            <li>✔ Clean and minimal UI</li>
            <li>✔ Built using React & Tailwind CSS</li>
          </ul>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-16 text-gray-500 text-sm">
        Built for learning, practice, and showcasing frontend skills.
      </div>

    </div>

    </>
  )
}

export default About