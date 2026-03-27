

import React from "react";

const Features = () => {
  const features = [
    {
      title: "TOPCon Cells",
      desc: "Neo 3.0 employs 27% efficient, next-generation TOPCon cells, delivering 670W output at 24.8% module efficiency.",
    },
    {
      title: "Efficient Bifacial Power Generation",
      desc: "The mainstream TOPCon bifacial rate is at 80%, while Tiger Neo 3.0 bifacial rate is at 85-95%.",
    },
    {
      title: "Excellent Low Light Performance",
      desc: "In low-irradiance conditions such as cloudy or dawn/dusk, TOPCon modules demonstrate superior performance.",
    },
    {
      title: "Optimized Temperature Coefficient",
      desc: "The temperature coefficient is optimized to −0.26%/°C delivering additional energy yield.",
    },
    {
      title: "UV Resistance Performance",
      desc: "TOPCon modules demonstrate superior performance in UV testing with better degradation resistance.",
    },
    {
      title: "Universal Application Scenarios",
      desc: "High power, high efficiency, high bifaciality and low degradation for universal deployment.",
    },
  ];

  return (
    <section
      className="relative py-24 md:py-32 lg:py-40 text-white flex flex-col justify-start items-center"
//      style={{
//   backgroundImage: 'url("/images/logo.16.jpeg")',
//   backgroundRepeat: "no-repeat",
//   backgroundPosition: "top center",
//   backgroundSize: "cover",
//   overflow: "hidden"
// }}


style={{
  backgroundImage: 'url("/images/logo.16.jpeg")',
  backgroundRepeat: "no-repeat",
  backgroundPosition: "center 20%", // thoda upar shift
  backgroundSize: "cover",
  width: "100%",
  height: "90vh", // 👈 yahan control (try 70vh - 80vh)
  backgroundColor: "white"
}}
 
    >


      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-7xl mx-auto px-4 md:px-6 text-center">
       <h4 className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-400 to-pink-500 
            text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-wider mb-6
            uppercase drop-shadow-lg">
  Why Choose Maxis Energy
</h4>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-6 p-4 md:p-5 lg:p-6
                transform transition-all duration-300
                hover:-translate-y-4 hover:shadow-2xl hover:bg-white/10"
            >
              <h3 className="text-xl md:text-2xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-sm md:text-base lg:text-lg text-gray-300">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;