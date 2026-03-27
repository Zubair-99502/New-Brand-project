import React from 'react';

const About = () => {
  return (
    <div id="about" className="font-sans text-white bg-black">
      
      {/* 1. Header Section with Video Background */}
      <div className="h-64 flex items-center justify-center relative overflow-hidden">
        {/* Video Background */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="/Solar.mp4" type="video/mp4" />
          {/* Fallback for browsers that don't support video */}
          Your browser does not support the video tag.
        </video>
        
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black/60"></div>
        
        {/* Content */}
        <h1 className="relative z-10 text-4xl md:text-5xl font-bold text-white">About Maxis Energy</h1>
      </div>

      {/* 2. Main Content Split Section */}
      <div className="flex flex-col md:flex-row bg-black">
        
        {/* Left Side: Image with Overlay */}
        <div className="md:w-1/2 relative h-80 md:h-[500px]">
          <img 
            src="/images/img3.jpeg" 
            alt="Reliable Energy" 
            className="w-full h-full object-cover opacity-70" 
          />
          <div className="absolute bottom-10 left-10">
            <h2 className="text-5xl font-extrabold leading-tight tracking-tighter">
              RELIABLE <br /> ENERGY
            </h2>
          </div>
        </div>

        {/* Right Side: Text Content */}
        <div className="md:w-1/2 p-10 md:p-20 flex flex-col justify-center">
          <p className="text-lg leading-relaxed text-gray-300">
            <span className="text-white font-bold text-xl block mb-4">Maxis Energy (Pvt.) Ltd.</span>
            Is a solar energy solution provider for residential and commercial applications. 
            We take pride in offering reliable and cost-effective solutions that set us apart from 
            our competitors. Our solutions are built using top-brand equipment and installed 
            with the highest quality standards to ensure that they function seamlessly.
          </p>
        </div>
      </div>

      {/* 3. Extra Images Section (Jaisa aapne manga tha) */}
      <div className="py-10 bg-[#0a0a0a] flex flex-wrap gap-6 justify-center">
        <div className="w-72 h-48 rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
          <img src="/images/img4.jpeg" alt="Work 1" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
        </div>
        <div className="w-72 h-48 rounded-xl overflow-hidden border border-gray-800 shadow-2xl">
          <img src="/images/img5.jpeg" alt="Work 2" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
        </div>
      </div>

    </div>
  );
};

export default About; // Yeh line sabse zaroori hai!