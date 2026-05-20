import React, { useState } from "react";
import { motion } from "framer-motion";
import { menuData } from "../data/menuData";

const FullMenu = () => {

  const [activeCategory, setActiveCategory] = useState("chat");

  const categories = [
    {label:"Chat", value:"chat"},
    {label:"Kaju & Badam", value:"kaju-badam"},
    {label:"Namkeen", value:"namkeen"},
    {label:"Snacks", value:"snacks"},
    {label:"South Indian", value:"south-indian"},
  ];

  const filteredItems = menuData.filter(
    item => item.category === activeCategory
  );

  return (
    <section
      id="full-menu"
      className="py-20 px-4 md:px-8 bg-[#fffdf7]"
    >

      {/* Heading */}

      <motion.h2
        initial={{opacity:0,y:-20}}
        whileInView={{opacity:1,y:0}}
        transition={{duration:0.5}}
        className="text-3xl md:text-4xl font-bold text-center text-yellow-800 mb-4"
      >
        Full Menu
      </motion.h2>

      <p className="text-center text-gray-600 mb-10">
        Explore our complete collection of sweets & snacks
      </p>


      {/* Category Buttons */}

      <div className="flex overflow-x-auto gap-3 justify-start md:justify-center mb-10 pb-2">

        {
          categories.map((cat)=>(
            <button
              key={cat.value}
              onClick={()=>setActiveCategory(cat.value)}
              className={`whitespace-nowrap px-5 py-2 rounded-full transition duration-300
              
              ${
                activeCategory===cat.value
                ? "bg-yellow-500 text-white shadow-lg"
                : "bg-white border border-gray-300 text-gray-700"
              }
              
              `}
            >
              {cat.label}
            </button>
          ))
        }

      </div>


      {/* Menu Items */}

      <motion.div
        layout
        className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden"
      >

        {
          filteredItems.map((item)=>(
            <motion.div
              layout
              key={item.id}
              initial={{opacity:0,y:15}}
              animate={{opacity:1,y:0}}
              transition={{duration:0.3}}
              className="flex justify-between items-center p-5 border-b last:border-none hover:bg-yellow-50 transition"
            >

              <h3 className="font-medium text-gray-800">
                {item.name}
              </h3>

              <span className="font-semibold text-yellow-700">
                ₹{item.price}
              </span>

            </motion.div>
          ))
        }

      </motion.div>

    </section>
  );
};

export default FullMenu;