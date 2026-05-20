import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500 mb-4">
            Kaligodam Sweets
          </h2>
          <p className="text-sm leading-relaxed">
            Serving authentic Bengali sweets with love and tradition. 
            Experience the true taste of Bengal in every bite.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-yellow-400 transition">Home</a></li>
            <li><a href="#products" className="hover:text-yellow-400 transition">Products</a></li>
            <li><a href="#about" className="hover:text-yellow-400 transition">About</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>
          <p className="text-sm mb-2">📍 Rishra, Hooghly, West Bengal</p>
          <p className="text-sm mb-2">📞 +91 9830855551</p>
          <p className="text-sm">✉️ info@kaligodamsweets.com</p>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} Kaligodam Sweets. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer