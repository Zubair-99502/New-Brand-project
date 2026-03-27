import React from 'react';

const Projects = () => {
  const btnClicked = () => {
    const element = document.getElementById('projects-carousel');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    // <section
    //   id="projects"
    //   className="py-20 sm:py-16 xs:py-12 bg-gray-900 bg-[url('/images/img5.jpeg')] bg-cover bg-center bg-no-repeat"
    // >
    //   <div className="container mx-auto px-4">
    //     <h2 className="text-4xl sm:text-3xl xs:text-2xl font-extrabold text-center text-white mb-20">
    //       Our <span className="text-yellow-400">Projects</span>
    //     </h2>

    //     <div className="overflow-hidden relative">
    //       <div
    //         className="flex gap-6 sm:gap-4 xs:gap-3 animate-scroll whitespace-nowrap"
    //         id="projects-carousel"
    //       >
    //         {/* Card 1 */}
    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img3.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="10KW Solar System"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">10KW Solar System</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Residential Project</p>
    //           </div>
    //         </div>

    //         {/* Card 2 */}
    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img4.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="Commercial Solar"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Commercial Solar</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">50KW Installation</p>
    //           </div>
    //         </div>

    //         {/* Card 3 */}
    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img6.jpeg"
    //             className="w-full h-60 sm:h-52 xs:h-48 object-cover"
    //             alt="Industrial Solar"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Industrial Solar</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Large Solar Project</p>
    //           </div>
    //         </div>

    //         {/* Card 4 */}
    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img6.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="Hybrid Solar System"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Hybrid Solar System</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Battery Backup</p>
    //           </div>
    //         </div>

    //         {/* Duplicate cards for smooth loop */}
    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img3.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="10KW Solar System"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">10KW Solar System</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Residential Project</p>
    //           </div>
    //         </div>

    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img4.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="Commercial Solar"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Commercial Solar</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">50KW Installation</p>
    //           </div>
    //         </div>

    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img5.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="Industrial Solar"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Industrial Solar</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Large Solar Project</p>
    //           </div>
    //         </div>

    //         <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
    //           <img
    //             src="/images/img6.jpeg"
    //             className="w-full h-48 sm:h-40 xs:h-36 object-cover"
    //             alt="Hybrid Solar System"
    //           />
    //           <div className="p-5 text-white">
    //             <h3 className="text-xl sm:text-lg xs:text-base font-bold">Hybrid Solar System</h3>
    //             <p className="text-gray-400 sm:text-sm xs:text-xs">Battery Backup</p>
    //           </div>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Button below carousel */}
    //     <div className="text-center mt-10">
    //       <button
    //         className="px-6 py-3 bg-green-400 text-gray-900 font-bold rounded-lg"
    //         onClick={btnClicked}
    //       >
    //         Our Projects
    //       </button>
    //     </div>
    //   </div>
    // </section>

    <section
  id="projects"
// className="py-20 sm:py-16 xs:py-12 bg-gray-900 bg-[url('/images/img10.jpeg')] bg-cover bg-no-repeat"
className="py-20 sm:py-16 xs:py-12 bg-gray-900 bg-[url('/images/img7.jpeg')] bg-cover bg-center bg-no-repeat"
  style={{
    backgroundPosition: "center 80%", // image moved down
    backgroundSize: "200%", // image made bigger
  }}
>
  <div className="container mx-auto px-4">
    <h2 className="text-4xl sm:text-3xl xs:text-2xl font-extrabold text-center text-white mb-20">
      Our <span className="text-yellow-400">Projects</span>
    </h2>

    <div className="overflow-hidden relative">
      <div
        className="flex gap-6 sm:gap-4 xs:gap-3 animate-scroll whitespace-nowrap"
        id="projects-carousel"
      >
        {/* Card 1 */}
        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img3.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="10KW Solar System"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">10KW Solar System</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Residential Project</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img4.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="Commercial Solar"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Commercial Solar</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">50KW Installation</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img6.jpeg"
            className="w-full h-60 sm:h-52 xs:h-48 object-cover"
            alt="Industrial Solar"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Industrial Solar</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Large Solar Project</p>
          </div>
        </div>

        {/* Card 4 */}
        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img6.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="Hybrid Solar System"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Hybrid Solar System</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Battery Backup</p>
          </div>
        </div>

        {/* Duplicate cards for smooth loop */}
        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img3.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="10KW Solar System"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">10KW Solar System</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Residential Project</p>
          </div>
        </div>

        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img4.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="Commercial Solar"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Commercial Solar</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">50KW Installation</p>
          </div>
        </div>

        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img5.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="Industrial Solar"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Industrial Solar</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Large Solar Project</p>
          </div>
        </div>

        <div className="flex-shrink-0 w-72 sm:w-64 xs:w-56 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
          <img
            src="/images/img6.jpeg"
            className="w-full h-48 sm:h-40 xs:h-36 object-cover"
            alt="Hybrid Solar System"
          />
          <div className="p-5 text-white">
            <h3 className="text-xl sm:text-lg xs:text-base font-bold">Hybrid Solar System</h3>
            <p className="text-gray-400 sm:text-sm xs:text-xs">Battery Backup</p>
          </div>
        </div>
      </div>
    </div>

    {/* Button below carousel */}
    <div className="text-center mt-10">
      <button
        className="px-6 py-3 bg-green-400 text-gray-900 font-bold rounded-lg"
        onClick={btnClicked}
      >
        Our Projects
      </button>
    </div>
  </div>
</section>
  );
};

export default Projects;