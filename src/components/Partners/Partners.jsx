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
      className="py-20 md:py-28 bg-cover bg-center bg-no-repeat relative overflow-hidden"
      style={{
        backgroundImage: 'url("/images/img4.jpeg")',
        minHeight: "100vh",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gray-900/30"></div>

      <div className="relative z-10">

        {/* Heading */}
        <div className="text-center mb-10 md:mb-12 px-4">
        {/* <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-blue-900 mb-6 tracking-wide">
  Our Trusted Partners
</h2> */}

<h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400">
  Our Trusted Partners
</h2>

          <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-medium max-w-3xl mx-auto leading-relaxed tracking-wide">
  We collaborate with globally recognized solar manufacturers to deliver
  high-quality panels, inverters, and reliable energy solutions for every
  project.
</p>
        </div>

        {/* Marquee */}
        <div className="bg-white w-full overflow-hidden py-4 mt-16 md:mt-28">

          <div className="flex animate-marquee whitespace-nowrap">

            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="mx-4 md:mx-6 flex-shrink-0">

                <div className="bg-white px-6 md:px-10 flex items-center justify-center">

                  <img
                    src={logo}
                    alt="partner"
                    className="h-20 sm:h-24 md:h-40 lg:h-52 object-contain"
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