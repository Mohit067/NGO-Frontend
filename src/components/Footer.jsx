import React from 'react';

const Footer = () => (
  <footer className="bg-gray-800 text-white p-6 text-center mt-auto">
    <div className="container mx-auto">
      <p>&copy; {new Date().getFullYear()} Our NGO. All rights reserved.</p>
      <p className="text-sm mt-2">Making a difference, one step at a time.</p>
    </div>
  </footer>
);

export default Footer;
