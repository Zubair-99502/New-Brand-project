import React from 'react';

const Solutions = () => {
  return (
    <div className="py-20 bg-white text-black">
      <div className="container mx-auto px-6">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">Our Solutions</h2>
        
        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Residential Section */}
          <div className="space-y-8">
            <div className="mb-6">
              <img src="/images/img3.jpeg" alt="Residential Solar" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-bold text-center">Residential</h3>
            </div>
            
            {/* On Grid */}
            <div className="bg-gray-100 rounded-xl p-6 border border-gray-300">
              <h4 className="text-xl font-semibold mb-4 text-green-400">On Grid</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Bill Reduction</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Net-Metered</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Replacement Warranties</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Operations & Maintenance</span>
                </li>
              </ul>
            </div>
            
            {/* Hybrid */}
            <div className="bg-gray-100 rounded-xl p-6 border border-gray-300">
              <h4 className="text-xl font-semibold mb-4 text-green-400">Hybrid</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Power Back-up</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Peak Shaving</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Operations & Maintenance</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Replacement Warranties</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Commercial Section */}
          <div className="space-y-8">
            <div className="mb-6">
              <img src="/images/img4.jpeg" alt="Commercial Solar" className="w-full h-48 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-bold text-center">Commercial</h3>
            </div>
            
            {/* On Grid */}
            <div className="bg-gray-100 rounded-xl p-6 border border-gray-300">
              <h4 className="text-xl font-semibold mb-4 text-green-400">On Grid</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Bill Reduction</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Net-Metered</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Replacement Warranties</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Operations & Maintenance</span>
                </li>
              </ul>
            </div>
            
            {/* Hybrid */}
            <div className="bg-gray-100 rounded-xl p-6 border border-gray-300">
              <h4 className="text-xl font-semibold mb-4 text-green-400">Hybrid</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Power Back-up</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Peak Shaving</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Operations & Maintenance</span>
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check-circle text-green-400 mr-3"></i>
                  <span>Replacement Warranties</span>
                </li>
              </ul>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Solutions;
