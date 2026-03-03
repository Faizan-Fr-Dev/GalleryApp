import React from "react"

const Contact = () => {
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
          Contact Us
        </h1>
        <p className="text-gray-400 text-lg">
          Have a question, feedback, or suggestion? We'd love to hear from you.
        </p>
      </div>

      {/* Main Section */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-300 mb-6 leading-relaxed">
            GalleryApp is a learning-based project. If you have ideas for
            improvement or want to discuss frontend development, feel free
            to reach out using the form.
          </p>

          <div className="space-y-4 text-gray-300">
            <p>📧 Email: <span className="text-amber-500">contact@galleryapp.dev</span></p>
            <p>📍 Location: Pakistan</p>
            <p>💬 Response Time: Within 24 hours</p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-zinc-900 rounded-xl p-6">
          <form className="space-y-4">
            <div>
              <label className="block mb-1 text-sm text-gray-400">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-2 rounded bg-black border border-zinc-700 
                text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm text-gray-400">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded bg-black border border-zinc-700 
                text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm text-gray-400">Message</label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full px-4 py-2 rounded bg-black border border-zinc-700 
                text-white focus:outline-none focus:border-amber-500"
              ></textarea>
            </div>

            <button
              type="button"
              className="w-full bg-amber-500 text-black font-bold py-2 rounded
              transition-all duration-300 hover:bg-amber-600 active:scale-95"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-16 text-gray-500 text-sm">
        This form is for UI demonstration purposes only.
      </div>

    </div>

    </>
  )
}

export default Contact