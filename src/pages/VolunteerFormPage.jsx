import React, { useState } from 'react';
import { UserPlus, Mail, Phone, MessageSquare } from 'lucide-react';

const VolunteerFormPage = ({ onSubmit }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill in all required fields.');
      return;
    }
    console.log('Submitted:', formData);
    onSubmit();
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-xl max-w-2xl mx-auto">
      <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">Become a Volunteer</h2>
      <p className="text-lg text-gray-700 mb-8 text-center">
        Your time and skills can make a significant impact. Please fill out the form below!
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <InputField label="Full Name" id="name" value={formData.name} onChange={handleChange} icon={<UserPlus />} required />
        <InputField label="Email" id="email" type="email" value={formData.email} onChange={handleChange} icon={<Mail />} required />
        <InputField label="Phone Number" id="phone" type="tel" value={formData.phone} onChange={handleChange} icon={<Phone />} required />
        <TextareaField label="Your Message / Interests" id="message" value={formData.message} onChange={handleChange} icon={<MessageSquare />} />
        <div className="text-center">
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Submit Application
          </button>
        </div>
      </form>
    </div>
  );
};

const InputField = ({ label, id, value, onChange, icon, type = "text", required = false }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
      {icon} {label} {required && <span className="text-red-500">*</span>}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      required={required}
      className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
    />
  </div>
);

const TextareaField = ({ label, id, value, onChange, icon }) => (
  <div>
    <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
      {icon} {label}
    </label>
    <textarea
      id={id}
      name={id}
      value={value}
      onChange={onChange}
      rows="4"
      className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
    ></textarea>
  </div>
);

export default VolunteerFormPage;
