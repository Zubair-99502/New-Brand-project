import React from "react";

const logos = [
  "/images/logo.12.jpeg",
  "/images/logo.11.jpg",
  "/images/logo.13.png",
  "/images/logo14.png",
  "/images/logo.15.png",
];
const Partners = () => {
  return (
    <section
      id="partners"
      className="py-32 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{
        backgroundImage: 'url("/images/img4.jpeg")',
        minHeight: "100vh",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-900/30"></div>

      <div className="relative z-10">

        {/* Heading */}
      <div className="text-center mb-12 px-4 -mt-20">
  <h2 className="text-4xl md:text-6xl font-bold text-yellow-400 mb-4 tracking-wide">
    Our Trusted Partners
  </h2>

  <p className="text-lg md:text-xl text-white font-medium max-w-3xl mx-auto leading-relaxed">
    We collaborate with globally recognized solar manufacturers to deliver
    high-quality panels, inverters, and reliable energy solutions for every
    project.
  </p>
</div>

        {/* Marquee */}
<div className="bg-white w-full overflow-hidden py-4 mt-48">

    <div className="flex animate-marquee whitespace-nowrap">
    {[...logos, ...logos].map((logo, index) => (
      <div key={index} className="mx-6 flex-shrink-0">
        <div className="bg-white px-8 md:px-10 flex items-center justify-center">
          <img
            src={logo}
            alt="partner"
            className="h-60 md:h-60 object-contain"
          />
        </div>
      </div>
    ))}
  </div>
</div>

      </div>

      {/* Animation */}
      <style>
        {`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
        `}
      </style>
    </section>
  );
};

export default Partners;

















