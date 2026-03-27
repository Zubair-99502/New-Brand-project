import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-10 md:py-12">
      <div className="max-w-7xl mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">

          <div>
            <div className="flex items-center space-x-2 mb-4">
              <i className="fas fa-solar-panel text-2xl text-yellow-400"></i>
              <span className="text-xl font-bold">
                Maxis<span className="text-yellow-400">Energy</span>
              </span>
            </div>

            <p className="text-gray-400 text-sm md:text-base">
              Leading the way in renewable energy solutions since 2009. Your trusted partner for sustainable power.
            </p>

            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
{/* 
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>

            <ul className="space-y-2 text-sm md:text-base">
              <li><a href="index.html" className="text-gray-400 hover:text-yellow-400 transition-colors">Home</a></li>
              <li><a href="services.html" className="text-gray-400 hover:text-yellow-400 transition-colors">Services</a></li>
              <li><a href="about.html" className="text-gray-400 hover:text-yellow-400 transition-colors">About Us</a></li>
              <li><a href="projects.html" className="text-gray-400 hover:text-yellow-400 transition-colors">Projects</a></li>
              <li><a href="contact.html" className="text-gray-400 hover:text-yellow-400 transition-colors">Contact Us</a></li>
            </ul>
          </div> */}

          <div>
            <h4 className="font-bold mb-4">Contact Info</h4>

            <ul className="space-y-2 text-sm md:text-base">
              <li className="text-gray-400">
                <i className="fas fa-map-marker-alt mr-2"></i>
                Banglow 204, Shahrah e Faisal, SMCHS, Block-A, Karachi
              </li>

              <li className="text-gray-400">
                <i className="fas fa-phone mr-2"></i>
                +92 30003 62947 (Maxis)
              </li>

              <li className="text-gray-400">
                <i className="fas fa-envelope mr-2"></i>
                info@maxisenergy.com.pk
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>

            <p className="text-gray-400 mb-4 text-sm md:text-base">
              Subscribe to get updates on solar energy trends and special offers.
            </p>

            <form className="flex flex-col sm:flex-row">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 rounded-lg sm:rounded-l-lg sm:rounded-r-none text-gray-900 focus:outline-none"
              />

              <button
                type="submit"
                className="solar-gradient px-4 py-2 mt-2 sm:mt-0 rounded-lg sm:rounded-r-lg sm:rounded-l-none hover:shadow-lg transition-all"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </form>

          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 md:pt-8 text-center">
          <p className="text-gray-400 text-sm md:text-base">
            © 2024 Maxis Solar Energy. All rights reserved. |
            <a href="#" className="hover:text-yellow-400 transition-colors"> Privacy Policy</a> |
            <a href="#" className="hover:text-yellow-400 transition-colors"> Terms of Service</a>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;