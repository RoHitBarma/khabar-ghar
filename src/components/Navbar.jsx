import React from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

import { useState, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {

    const handleScroll = () => {

      if (window.scrollY > lastScrollY) {
        // scrolling down
        setShowNavbar(false);
      } else {
        // scrolling up
        setShowNavbar(true);
      }

      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, [lastScrollY]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div
      className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] md:w-[85%] z-50 transition-transform duration-500 ${
        showNavbar
        ? "translate-y-0"
        : "-translate-y-32"
      }`}
    >
      
      <div className="flex justify-between items-center px-6 py-3 bg-[#f8f3eb]/70 backdrop-blur-xl rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-white/40">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 flex items-center justify-center border border-yellow-500 rounded-full text-yellow-600 font-bold">
            KS
          </div>

          <div>
            <h1 className="font-[Playfair_Display] text-lg font-semibold text-gray-800">
              Kaligodam Sweets
            </h1>
            <p className="text-xs text-gray-500 tracking-wide">
              Authentic Bengali Taste
            </p>
          </div>
        </div>

        {/* Menu */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
          <li className="relative group cursor-pointer">
            <a href="#products">Popular Sweets</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer">
            <a href="#full-menu">Full Menu</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer">
            <a href="#about">About</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all group-hover:w-full"></span>
          </li>

          <li className="relative group cursor-pointer">
            <a href="#contact">Contact</a>
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-500 transition-all group-hover:w-full"></span>
          </li>
        </ul>

        {/* CTA Button */}
        {/* Desktop CTA */}
        <a
          href="https://maps.app.goo.gl/gHdA9JjRHwGDThzLA"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:block bg-yellow-500 text-white px-5 py-2 text-sm rounded-full shadow-[0_6px_20px_rgba(234,179,8,0.4)] hover:bg-yellow-600 transition duration-300"
        >
          Visit Our Shop
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-gray-800"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>

      </div>

      {/* Mobile Menu */}
      {
        
          <div 
            className={`md:hidden mt-3 bg-[#f8f3eb]/90 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden transition-all duration-500 ease-in-out ${
              menuOpen
              ? "max-h-[400px] opacity-100 p-6"
              : "max-h-0 opacity-0 p-0"
            }`}
          >
            
            <ul className="flex flex-col gap-4 text-gray-700 font-medium">
              <li className="hover:text-yellow-600 transition duration-300">
                <a href="#products" onClick={closeMenu}>Popular Sweets</a>
              </li>
              <li className="hover:text-yellow-600 transition duration-300">
                <a href="#full-menu" onClick={closeMenu}>Full Menu</a>
              </li>
              <li className="hover:text-yellow-600 transition duration-300">
                <a href="#about" onClick={closeMenu}>About</a>
              </li>
              <li className="hover:text-yellow-600 transition duration-300">
                <a href="#contact" onClick={closeMenu}>Contact</a>
              </li>
            </ul>

            <a
              href="https://maps.app.goo.gl/gHdA9JjRHwGDThzLA"
              target="_blank"
              rel="noopener noreferrer"
              className="block mt-5 w-full bg-yellow-500 text-white py-3 rounded-full shadow-lg hover:bg-yellow-600 transition"
            >
              Visit Our Shop
            </a>

          </div>
        
      }
    </div>
  );
};

export default Navbar;