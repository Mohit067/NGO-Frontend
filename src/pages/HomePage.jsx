import React from 'react';
import FeatureCard from '../components/FeatureCard';

const HomePage = ({ navigateToVolunteer }) => (
  <div className="bg-white p-8 rounded-lg shadow-xl text-center">
    <h2 className="text-5xl font-extrabold text-blue-700 mb-6 leading-tight">
      Empowering Communities, Changing Lives
    </h2>
    <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
      Join us in our mission to create a brighter future through sustainable development, education, and humanitarian aid.
    </p>
    <img
      src="https://placehold.co/800x400/ADD8E6/000000?text=Community+Impact"
      alt="Community Impact"
      className="w-full h-auto rounded-lg shadow-md mb-8 mx-auto max-w-4xl"
    />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
      <FeatureCard title="Education for All" description="Providing access to quality education for underprivileged children." icon="📚" />
      <FeatureCard title="Healthcare Initiatives" description="Delivering essential medical services to remote and underserved areas." icon="🏥" />
      <FeatureCard title="Environmental Protection" description="Working towards a greener planet through conservation and awareness." icon="🌳" />
    </div>
    <button
      onClick={navigateToVolunteer}
      className="mt-12 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
    >
      Become a Volunteer Today!
    </button>
  </div>
);

export default HomePage;
