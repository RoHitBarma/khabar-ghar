import React from 'react';
import { useState } from 'react';
import Rasgulla from '../assets/Rasgulla.jpg';
import Sandesh from '../assets/sandesh.jpg';
import MishtiDoi from '../assets/mishtiDoi.jpg';
import shamosa from '../assets/shamosa.jpg';
import Barfi from '../assets/barfi.jpg';
import { motion, AnimatePresence } from 'framer-motion';

const Products = () => {

  const [visible, setVisible] = useState(3);

  const productList = [
    {img: Rasgulla, name: 'Rasgulla'},
    {img: Sandesh, name: 'Sandesh'},
    {img: MishtiDoi, name: 'Mishti Doi'},
    {img: Barfi, name: "Barfi"},
    {img: shamosa, name: "Shamosa"},
  ];

//   return (
//     <div className="py-20 px-8 bg-gray-100">
      
//       <motion.h2 
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.5 }}
//         className="text-3xl font-bold text-center mb-12 text-yellow-800"
//       >
//         Our Special Sweets
//       </motion.h2>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {productList.slice(0, visible).map((item, index) => (
//           <motion.div
//             key={index}
//             initial={{opacity: 0, y: 20}}
//             animate={{opacity: 1, y: 0}}
//             transition={{ duration: 0.5 }}
//             className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition duration-300 hover:shadow-xl hover:-translate-y-2"
//           >
//             <img src={item.img} alt={item.name} className='h-48 w-full object-cover'/>
//             <div className="p-4 text-center">
//               <h3 className="text-xl font-semibold">{item.name}</h3>
//             </div>
//           </motion.div>
//         ))}

//       </div>
//         {/* Show More Button */}
//         {visible < productList.length && (
//           <div className="flex justify-center mt-10">
//             <button
//               onClick={() => 
//                 visible >= productList.length
//                 ? setVisible(3)
//                 : setVisible(prev => prev + 3)
//               }
//               className="bg-yellow-500 text-white px-6 py-3 rounded-full hover:bg-yellow-600 transition duration-300 shadow-lg"
//             >
//               {visible >= productList.length ? "Show Less" : "Show More"}
//             </button>
//           </div>
//         )}
//     </div>
//   );
// };

// export default Products;
 return (
    <div id='products' className="py-20 px-8 bg-gray-100">
      
      {/* Heading */}
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-center mb-12 text-yellow-800"
      >
        Our Special Sweets
      </motion.h2>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        {productList.slice(0, visible).map((item, index) => (
          <motion.div
            key={index}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            // whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer transition duration-300 hover:shadow-xl hover:-translate-y-2"
          >
            <img 
              src={item.img} 
              alt={item.name} 
              className="h-48 w-full object-cover transition duration-500"
            />
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold">{item.name}</h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Button OUTSIDE grid */}
      <div className="flex justify-center mt-10">
        <button
          onClick={() =>
            visible >= productList.length
              ? setVisible(3)            // show less
              : setVisible(prev => prev + 3) // show more
          }
          className="bg-yellow-500 text-white px-6 py-3 rounded-full hover:bg-yellow-600 transition duration-300 shadow-lg"
        >
          {visible >= productList.length ? "Show Less" : "Show More"}
        </button>
      </div>

    </div>
  );
};

export default Products;