import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden">
      {/* VIDEO BACKGROUND */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/Solar.mp4" type="video/mp4" />
      </video>

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 z-10"></div>

      {/* HERO TEXT */}
      <div className="relative z-20 container mx-auto px-4 text-left">
        {/* <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-snug sm:leading-snug md:leading-tight mb-4 md:mb-6" mt-12>
  Powering Homes<br />
  <span className="text-green-400">Empowering You</span>
</h1> */}

<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-snug sm:leading-snug md:leading-tight mb-4 md:mb-6 -mt-8 md:-mt-12">
  Powering Homes<br />
  <span className="text-white-400">Empowering You</span>
</h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-200 mt-4 sm:mt-6 max-w-md md:max-w-2xl">
          Leading solar energy solutions for a sustainable future
        </p>
      </div>

      {/* Bottom Feature Icons Section */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="flex flex-col md:flex-row items-start md:justify-end space-y-4 md:space-y-0 md:space-x-6 lg:space-x-8">
            {/* Feature 1 */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-users text-lg sm:text-xl text-white"></i>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white text-left">
                In-house Installation Team
              </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 lg:h-8 bg-white/20"></div>

            {/* Feature 2 */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-shield-alt text-lg sm:text-xl text-white"></i>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white text-left">
                Swift Warranty Claims
              </p>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 lg:h-8 bg-white/20"></div>

            {/* Feature 3 */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
                <i className="fas fa-warehouse text-lg sm:text-xl text-white"></i>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-white text-left">
                Guaranteed Stock Availability
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;