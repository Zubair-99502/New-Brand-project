import React from 'react';

const Projects = () => {
  const btnClicked = () => {
    const element = document.getElementById('projects-carousel');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-20 bg-gray-900 bg-[url('/images/img5.jpeg')] bg-cover bg-center bg-no-repeat">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center text-white mb-20">
          Our <span className="text-yellow-400">Projects</span>
        </h2>
        
        <div className="overflow-hidden relative">
          <div className="flex gap-6 animate-scroll whitespace-nowrap" id="projects-carousel">
            {/* Card 1 */}
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img3.jpeg" className="w-full h-48 object-cover" alt="10KW Solar System" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">10KW Solar System</h3>
                <p className="text-gray-400">Residential Project</p>
              </div>
            </div>
            
            {/* Card 2 */}
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img4.jpeg" className="w-full h-48 object-cover" alt="Commercial Solar" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Commercial Solar</h3>
                <p className="text-gray-400">50KW Installation</p>
              </div>
            </div>
            
            {/* Card 3 */}
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img6.jpeg" className="w-full h-60 object-cover" alt="Industrial Solar" />                   
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Industrial Solar</h3>
                <p className="text-gray-400">Large Solar Project</p>
              </div>
            </div>
            
            {/* Card 4 */}
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img6.jpeg" className="w-full h-48 object-cover" alt="Hybrid Solar System" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Hybrid Solar System</h3>
                <p className="text-gray-400">Battery Backup</p>
              </div>
            </div>
            
            {/* Duplicate cards for smooth loop */}
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img3.jpeg" className="w-full h-48 object-cover" alt="10KW Solar System" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">10KW Solar System</h3>
                <p className="text-gray-400">Residential Project</p>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img4.jpeg" className="w-full h-48 object-cover" alt="Commercial Solar" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Commercial Solar</h3>
                <p className="text-gray-400">50KW Installation</p>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img5.jpeg" className="w-full h-48 object-cover" alt="Industrial Solar" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Industrial Solar</h3>
                <p className="text-gray-400">Large Solar Project</p>
              </div>
            </div>
            
            <div className="flex-shrink-0 w-72 bg-gray-800 rounded-xl overflow-hidden shadow-lg">
              <img src="/images/img6.jpeg" className="w-full h-48 object-cover" alt="Hybrid Solar System" />
              <div className="p-5 text-white">
                <h3 className="text-xl font-bold">Hybrid Solar System</h3>
                <p className="text-gray-400">Battery Backup</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Button below carousel */}
        <div className="text-center mt-10">
          <button
            className="px-6 py-3 bg-yellow-400 text-gray-900 font-bold rounded-lg"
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