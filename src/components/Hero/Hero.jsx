import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover">
        <source src="/Solar.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* HERO TEXT */}
      <div className="relative z-20 container mx-auto px-4">
        <h1 className="text-6xl md:text-7xl font-bold text-white leading-tight">
          Powering Homes<br />
          <span className="text-green-400">Empowering You</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mt-6 max-w-2xl">
          Leading solar energy solutions for a sustainable future
        </p>
      </div>

      {/* Bottom Feature Icons Section */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-end space-y-4 md:space-y-0 md:space-x-8">
            {/* Feature 1 */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-users text-xl text-white"></i>
              </div>
              <p className="text-sm font-semibold text-white">In-house Installation Team</p>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block w-px h-8 bg-white/20"></div>
            
            {/* Feature 2 */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-shield-alt text-xl text-white"></i>
              </div>
              <p className="text-sm font-semibold text-white">Swift Warranty Claims</p>
            </div>
            
            {/* Divider */}
            <div className="hidden md:block w-px h-8 bg-white/20"></div>
            
            {/* Feature 3 */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-warehouse text-xl text-white"></i>
              </div>
              <p className="text-sm font-semibold text-white">Guaranteed Stock Availability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
