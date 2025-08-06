import React from 'react';

const FeatureCard = ({ title, description, icon }) => (
  <div className="bg-blue-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-2xl font-bold text-blue-700 mb-3">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default FeatureCard;
