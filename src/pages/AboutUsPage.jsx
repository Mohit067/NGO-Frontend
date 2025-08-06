import React from 'react';
import ValueCard from '../components/ValueCard';

const AboutUsPage = () => (
  <div className="bg-white p-8 rounded-lg shadow-xl">
    <h2 className="text-4xl font-bold text-blue-700 mb-6 text-center">About Our Mission</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div>
        <p className="text-lg text-gray-700 mb-4">
          At Our NGO, we believe in the power of collective action to bring about positive change. Founded in 20XX, our organization has been dedicated to addressing critical social and environmental challenges across various communities.
        </p>
        <p className="text-lg text-gray-700 mb-4">
          Our <strong>mission</strong> is to empower individuals and communities through sustainable development, education, healthcare, and environmental conservation.
        </p>
        <p className="text-lg text-gray-700">
          Our <strong>vision</strong> is a compassionate and equitable society where everyone has access to basic necessities, education, and a healthy environment.
        </p>
      </div>
      <div className="flex justify-center">
        <img
          src="https://placehold.co/600x400/ADD8E6/000000?text=Our+Team"
          alt="Our Team"
          className="w-full max-w-md h-auto rounded-lg shadow-md"
        />
      </div>
    </div>

    <div className="mt-12 text-center">
      <h3 className="text-3xl font-bold text-blue-700 mb-6">Our Core Values</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ValueCard title="Integrity" description="Operating with honesty and transparency in all our endeavors." />
        <ValueCard title="Compassion" description="Approaching every challenge with empathy and a desire to help." />
        <ValueCard title="Sustainability" description="Implementing solutions that are environmentally sound and long-lasting." />
      </div>
    </div>
  </div>
);

export default AboutUsPage;
