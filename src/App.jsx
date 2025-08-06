import React, { useState } from 'react';
import { Home, Info, UserPlus, CheckCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import VolunteerFormPage from './pages/VolunteerFormPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const navigate = (page) => {
    setCurrentPage(page);
    setShowSuccessMessage(false);
  };

  const handleVolunteerSubmit = () => {
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      setCurrentPage('home');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 flex flex-col">
      <Navbar currentPage={currentPage} navigate={navigate} />
      
      {showSuccessMessage && (
        <div className="fixed top-0 left-0 w-full bg-green-500 text-white p-4 text-center text-lg font-semibold flex items-center justify-center z-50 rounded-b-lg shadow-lg">
          <CheckCircle className="w-6 h-6 mr-2" />
          Thank you for volunteering! We'll be in touch soon.
        </div>
      )}

      <main className="flex-grow container mx-auto p-6">
        {currentPage === 'home' && <HomePage navigateToVolunteer={() => navigate('volunteer')} />}
        {currentPage === 'about' && <AboutUsPage />}
        {currentPage === 'volunteer' && <VolunteerFormPage onSubmit={handleVolunteerSubmit} />}
      </main>

      <Footer />
    </div>
  );
};

export default App;
