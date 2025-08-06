import React from 'react';

const ValueCard = ({ title, description }) => (
  <div className="bg-green-50 p-6 rounded-lg shadow-md">
    <h4 className="text-xl font-bold text-green-700 mb-2">{title}</h4>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default ValueCard;
