import React, { useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Features from './components/Features/Features';
import Projects from './components/Projects/Projects';
import Partners from './components/Partners/Partners';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './assets/styles/style.css';

const App = () => {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Features />
      <Projects />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
