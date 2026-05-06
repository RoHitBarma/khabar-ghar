// import React from 'react'
// import { motion } from 'framer-motion'
// import hero_right from '../assets/hero_right.png';

// const Hero = () => {

//   const container = {
//     hidden: {},
//     visible: {
//       transition: {
//         staggerChildren: 0.25,
//         delayChildren: 0.2
//       }
//     }
//   }

//   // individual item animation
//   const item = {
//     hidden: { opacity: 0, y: 30 },
//     visible: { opacity: 1, y: 0 }
//   }

//   return (
//     <div id='hero' className='min-h-screen relative flex items-center pt-20 md:pt-28'>

//       {/* Background Image */}
//       <div 
//         className="absolute inset-0 bg-cover bg-center"
//         style={{
//           backgroundImage: `url(${hero_right})`
//         }}
//       ></div>

//       {/* Gradient Overlay */}
//       <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

//       {/* Content */}
//       <motion.div
//         variants={container} 
//         initial="hidden"
//         animate="visible"
//         className='relative text-white px-6 max-w-lg ml-10 md:ml-24'
//       >
//         <div className="flex items-center gap-3 mb-4">
//           <div className="w-10 h-[2px] bg-yellow-400"></div>
//           <motion.p
//             variants={item}
//             className="text-yellow-200 font-semibold tracking-wider text-sm"
//           >
//             FRESHLY MADE EVERY MORNING
//           </motion.p>
//         </div>

//         <motion.h1
//           variants={item}
//           className='font-[Playfair_Display] text-4xl md:text-5xl font-semibold leading-[1.2] mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)]'
//         >
//           Traditional Indian <br />
//           sweets with a{" "}
//           <span className="text-yellow-400">modern</span> touch.
//         </motion.h1>

//         <motion.p
//           variants={item}
//           className="text-gray-200 mb-6 text-lg max-w-md"
//         >
//           Celebrate every moment with handcrafted sweets made from pure ingredients.
//         </motion.p>

//         <motion.button
//           variants={item}
//           whileHover={{ scale: 1.05 }}
//           whileTap={{ scale: 0.95 }}
//           className="bg-yellow-500 px-6 py-3 rounded-full text-white font-medium shadow-lg hover:bg-yellow-600 transition duration-300"
//         >
//           Explore Our Sweets →
//         </motion.button>
//       </motion.div>

//     </div>
//   )
// }

// export default Hero


import React from 'react'
import { motion } from 'framer-motion'
import hero_right from '../assets/hero_right.png';

const Hero = () => {

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <div className="h-[100vh] relative flex items-center px-4 md:px-6">

      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-[position:85%_center] md:bg-center"
        style={{
          backgroundImage: `url(${hero_right})`
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>

      {/* Content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative text-white max-w-[90%] md:max-w-lg pt-36 md:pt-0"
      >

        {/* Top small text */}
        <div className="flex items-center gap-3 mb-3 md:mb-4 pt-4">
          <div className="w-8 md:w-10 h-[2px] bg-yellow-400"></div>
          <motion.p
            variants={item}
            className="text-yellow-200 text-xs md:text-sm tracking-wider"
          >
            FRESHLY MADE EVERY MORNING
          </motion.p>
        </div>

        {/* Heading */}
        <motion.h1
          variants={item}
          className="font-[Playfair_Display] text-3xl md:text-5xl font-bold leading-[1.3] md:leading-[1.2] mb-5 md:mb-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]"
        >
          Traditional Indian <br />
          sweets with a{" "}
          <span className="text-yellow-400">modern</span> touch.
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          variants={item}
          className="text-gray-200 mb-6 text-base md:text-lg"
        >
          Celebrate every moment with handcrafted sweets made from pure ingredients.
        </motion.p>

        {/* Button */}
        <motion.button
          variants={item}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-yellow-500 px-5 py-3 md:px-6 md:py-3 text-sm md:text-base rounded-full text-white font-medium shadow-lg hover:bg-yellow-600 transition"
        >
          Explore Our Sweets →
        </motion.button>

        <div className="flex gap-3 mt-6">

        <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg text-white text-xs">
          ⭐ Fresh Daily
        </div>

        <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg text-white text-xs">
          🥛 Pure Milk
        </div>

        <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-lg text-white text-xs">
          🚚 Fast Delivery
        </div>

      </div>

      </motion.div>
    </div>
  )
}

export default Hero