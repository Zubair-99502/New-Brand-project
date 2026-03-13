import React, { useState } from 'react';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
    handleMobileMenuClose();
  };

  return (
    <>
      {/* Navigation Bar */}
      <nav id="navbar" className="fixed top-0 left-0 right-0 z-50 bg-transparent transition-all duration-500">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-18">
            {/* Logo */}
            <a href="./index.html" className="flex items-center space-x-2">
              <i className="fas fa-solar-panel text-3xl text-green-400"></i>
              <span className="text-2xl font-bold text-white">Maxis Solar Energy</span>
            </a>
            
            {/* Desktop Menu Items - Centered */}
            <div className="hidden md:flex items-center space-x-6 text-xl font-bold absolute left-1/2 transform -translate-x-1/2">
              <a href="/#home" target="_blank" rel="noopener noreferrer" className="nav-link text-white hover:text-green-400 transition-all duration-300 relative group">
                Home
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              
              <a href="/#about" target="_blank" rel="noopener noreferrer" className="nav-link text-white hover:text-green-400 transition-all duration-300 relative group">
                About Us
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              
              <a href="/#services" target="_blank" rel="noopener noreferrer" className="nav-link text-white hover:text-green-400 transition-all duration-300 relative group">
                Services
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              
              <a href="/#contact" target="_blank" rel="noopener noreferrer" className="nav-link text-white hover:text-green-400 transition-all duration-300 relative group">
                Contact Us
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
              
              <a href="/#projects" target="_blank" rel="noopener noreferrer" className="nav-link text-white hover:text-green-400 transition-all duration-300 relative group">
                Our Projects
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-green-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </div>
            
            {/* Phone Number */}
            <div className="hidden md:flex items-center">
              <a href="tel:+923000362947" className="phone-button px-5 py-3 rounded-full text-white text-lg font-bold flex items-center justify-center space-x-2 bg-green-600/20 backdrop-blur-md border border-green-400/30 hover:bg-green-600/30 transition-all duration-300">
                <i className="fas fa-phone text-lg"></i>
                <span>+92 300 0362947</span>
              </a>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              id="mobile-menu-btn" 
              className="md:hidden text-white/90 hover:text-green-400 transition-all duration-300"
              onClick={handleMobileMenuToggle}
            >
              <i className="fas fa-bars text-2xl"></i>
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div id="mobile-menu" className={`mobile-menu fixed top-0 right-0 w-64 h-full bg-gray-900/95 backdrop-blur-xl z-40 md:hidden ${isMobileMenuOpen ? 'active' : ''}`}>
        <div className="p-4">
          <button 
            id="close-menu-btn" 
            className="text-white/90 hover:text-green-400 mb-8 transition-all duration-300"
            onClick={handleMobileMenuClose}
          >
            <i className="fas fa-times text-2xl"></i>
          </button>
          <div className="flex flex-col space-y-4">
            <a href="/#home" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-green-400 py-2 transition-all duration-300" onClick={(e) => handleSmoothScroll(e, '#home')}>Home</a>
            <a href="/#about" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-green-400 py-2 transition-all duration-300" onClick={(e) => handleSmoothScroll(e, '#about')}>About Us</a>
            <a href="/#services" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-green-400 py-2 transition-all duration-300" onClick={(e) => handleSmoothScroll(e, '#services')}>Services</a>
            <a href="/#contact" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-green-400 py-2 transition-all duration-300" onClick={(e) => handleSmoothScroll(e, '#contact')}>Contact Us</a>
            <a href="/#projects" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-green-400 py-2 transition-all duration-300" onClick={(e) => handleSmoothScroll(e, '#projects')}>Our Projects</a>
            <a href="tel:+923000362947" className="phone-button px-4 py-2 rounded-full text-white font-semibold flex items-center justify-center space-x-2 mt-4 bg-green-600/20 backdrop-blur-md border border-green-400/30 hover:bg-green-600/30 transition-all duration-300">
              <i className="fas fa-phone"></i>
              <span>+92 300 0362947</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
