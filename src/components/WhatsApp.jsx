import React from 'react'
import { FaWhatsapp } from "react-icons/fa";

const WhatsApp = () => {
  return (
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50"
    >
      <div className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:scale-110 transition duration-300">
        <FaWhatsapp className='text-3xl'/>
      </div>
    </a>
  );
};

export default WhatsApp