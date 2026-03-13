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
      className="relative py-28 text-white"
      style={{
        backgroundImage: 'url("/images/img6.jpeg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <h4 className="text-yellow-400 text-lg font-bold tracking-wide -mt-12 mb-6">
  Why Choose Maxis Energy
</h4>
        {/* <h2 className="text-4xl font-bold mb-16">
          Efficiency and Reliability Dual Drive
        </h2> */}

        {/* Cards */}
        {/* <div className="grid md:grid-cols-3 gap-6">

          {features.map((item, index) => (
            <div
              key={index}
              className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-10 text-2xl text-base md:text-lg
              transform transition-all duration-300
              hover:-translate-y-4 hover:shadow-2xl hover:bg-white/10"
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-300 text-sm">
                {item.desc}
              </p>
            </div>
          ))}

        </div> */}

        <div className="grid md:grid-cols-3 gap-6">
  {features.map((item, index) => (
    <div
      key={index}
      className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-10
        transform transition-all duration-300
        hover:-translate-y-4 hover:shadow-2xl hover:bg-white/10"
    >
      <h3 className="text-2xl font-semibold mb-3">{item.title}</h3>
      <p className="text-base md:text-lg text-gray-300">{item.desc}</p>
    </div>
  ))}
</div>
      </div>
    </section>
  );
};

export default Features;