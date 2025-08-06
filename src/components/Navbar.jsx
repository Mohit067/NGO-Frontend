import React from 'react';
import NavItem from './NavItem';
import { Home, Info, UserPlus } from 'lucide-react';

const Navbar = ({ currentPage, navigate }) => (
  <nav className="bg-blue-600 p-4 shadow-md">
    <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
      <h1 className="text-white text-3xl font-bold mb-2 md:mb-0">Our NGO</h1>
      <div className="flex space-x-4">
        <NavItem icon={<Home className="w-5 h-5" />} text="Home" onClick={() => navigate('home')} isActive={currentPage === 'home'} />
        <NavItem icon={<Info className="w-5 h-5" />} text="About Us" onClick={() => navigate('about')} isActive={currentPage === 'about'} />
        <NavItem icon={<UserPlus className="w-5 h-5" />} text="Volunteer" onClick={() => navigate('volunteer')} isActive={currentPage === 'volunteer'} />
      </div>
    </div>
  </nav>
);

export default Navbar;
