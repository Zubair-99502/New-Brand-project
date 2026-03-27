import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    system: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
      alert("Please fill all required fields");
      return;
    }

    alert(`Thank you ${formData.firstName}! Your quote request has been submitted.`);

    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      system: '',
      message: ''
    });
  };

  return (
   <section id="contact" className="bg-white py-0 px-0 flex justify-star">
      
{/* <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 md:p-8 ml-28"> */}
<div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg px-6 py-20 md:px-8 md:py-24 ml-48">
{/* <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg px-6 py-8 md:px-8 md:py-10 mx-auto"> */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-yellow-500 text-center mb-2">
  Get Your Free Quote
</h2>

<p className="text-base md:text-lg lg:text-xl text-center text-gray-600 mb-6">
  Fill out the form and our solar experts will contact you within 24 hours.
</p>


        <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5" onSubmit={handleSubmit}>

          <div>
            <label className="text-black font-medium text-sm">First Name</label>
            <input
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm text-black"
            />
          </div>

          <div>
            <label className="text-black font-medium text-sm">Last Name</label>
            <input
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm text-black"
            />
          </div>

          <div>
            <label className="text-black font-medium text-sm">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm text-black"
            />
          </div>

          <div>
            <label className="text-black font-medium text-sm">Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm text-black"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-black font-medium text-sm">System Kilowatt Required</label>
            <select
              name="system"
              value={formData.system}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 bg-white text-black focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm"
            >
              <option value="">Select System</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
              <option value="industrial">Industrial</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-black font-medium text-sm">Message</label>
            <textarea
              rows="3"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="w-full mt-1 p-3 md:p-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-yellow-400 outline-none shadow-sm text-sm text-black"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full md:col-span-2 bg-yellow-500 text-white py-3 md:py-2.5 rounded-lg font-semibold hover:bg-yellow-600 transition-all shadow-md hover:shadow-lg text-sm"
          >
            Get Free Quote
          </button>

        </form>
      </div>
    </section>
  );
};

export default Contact;