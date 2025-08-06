import React from 'react';

const NavItem = ({ icon, text, onClick, isActive }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-300
      ${isActive ? 'bg-blue-700 text-white shadow-lg' : 'text-blue-100 hover:bg-blue-500 hover:text-white'}`}
  >
    {icon}
    <span className="font-semibold">{text}</span>
  </button>
);

export default NavItem;
