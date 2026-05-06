import React from 'react'
import { motion } from 'framer-motion'
import { FaLeaf, FaHeart, FaAward } from "react-icons/fa"

const About = () => {
  return (
    <div id="about" className="py-24 px-6 bg-yellow-50 text-center">

      {/* Heading */}
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold text-yellow-800 mb-6"
      >
        About Us
      </motion.h2>

      {/* Description */}
      <p className="max-w-2xl mx-auto text-gray-700 mb-12 text-lg">
        We have been serving authentic Bengali sweets for years, blending 
        tradition with love. Every sweet is handcrafted using pure ingredients 
        to bring you the true taste of Bengal.
      </p>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

        {/* Card 1 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition">
          <FaLeaf className="text-yellow-500 text-3xl mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Pure Ingredients</h3>
          <p className="text-gray-600 text-sm">
            Made with fresh milk, natural flavors, and zero compromise on quality.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition">
          <FaHeart className="text-yellow-500 text-3xl mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Made with Love</h3>
          <p className="text-gray-600 text-sm">
            Every sweet is handcrafted with care and passion.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-1 transition">
          <FaAward className="text-yellow-500 text-3xl mx-auto mb-4" />
          <h3 className="font-semibold text-xl mb-2">Trusted Taste</h3>
          <p className="text-gray-600 text-sm">
            Loved by thousands of customers for authentic flavor.
          </p>
        </div>

      </div>

    </div>
  )
}

export default About