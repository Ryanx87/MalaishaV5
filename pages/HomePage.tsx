
import React, { useState } from 'react';
import { SERVICES } from '../constants';
import ServiceCard from '../components/ServiceCard';
import { ServiceCategory } from '../types';

const HomePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');

  const filteredServices = SERVICES.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: ('All' | ServiceCategory)[] = ['All', ...Object.values(ServiceCategory)];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-700 to-black">
          Find Local Services in South Africa
        </h1>
        <p className="mt-2 text-lg text-gray-600">Connecting you with trusted local professionals.</p>
      </div>

      <div className="sticky top-20 z-10 p-4 bg-white/50 backdrop-blur-lg rounded-2xl shadow-sm">
        <input
          type="text"
          placeholder="Search for a service (e.g., 'plumber', 'nails')"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
        />
        <div className="flex flex-wrap gap-2 mt-4 justify-center">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${selectedCategory === category ? 'bg-gradient-to-r from-purple-600 to-black text-white shadow-md' : 'bg-white/50 text-gray-700 hover:bg-white'}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No services found. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;
