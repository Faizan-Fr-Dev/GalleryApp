import React from "react"
import App from "../App"

const Home = () => {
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





    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
      
      {/* Hero Section */}
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-amber-500">
        Welcome to GalleryApp
      </h1>

      <p className="text-gray-400 max-w-xl text-center mb-8">
        Explore a beautiful collection of high-quality images fetched from
        the Picsum API. Simple, fast, and elegant gallery experience.
      </p>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <a
          href="/Gallery"
          className="px-6 py-3 bg-amber-500 text-black font-bold rounded 
          transition-all duration-300 hover:bg-amber-600 active:scale-95"
        >
          View Gallery
        </a>

        <a
          href="/about"
          className="px-6 py-3 border border-amber-500 text-amber-500 
          font-bold rounded transition-all duration-300 
          hover:bg-amber-500 hover:text-black active:scale-95"
        >
          Learn More
        </a>
      </div>

    </div>
    </>
  )
}

export default Home