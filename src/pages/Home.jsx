import React from 'react'
import Navbar from "../components/Navbar.jsx"
import Hero from "../components/Hero.jsx"
import Products from "../components/Products.jsx";
import FullMenu from "../components/FullMenu.jsx";
import About from "../components/About.jsx";
import Footer from "../components/Footer.jsx";
import WhatsApp from '../components/WhatsApp.jsx';

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Products />
      <FullMenu />
      <About />
      <Footer />
      <WhatsApp />
    </>
  );
}

export default Home