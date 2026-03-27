import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import About from '../components/About/About';
import Solutions from '../components/Solutions/Solutions';
import Footer from '../components/Footer/Footer';

const AboutPage = () => {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <About />
      <Solutions />
      <Footer />
    </div>
  );
};

export default AboutPage;
