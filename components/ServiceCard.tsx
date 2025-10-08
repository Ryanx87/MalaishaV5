
import React from 'react';
import { Link } from 'react-router-dom';
import { Service, User } from '../types';
import { USERS } from '../constants';
import GlassCard from './GlassCard';
import StarRating from './StarRating';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const provider = USERS.find(u => u.id === service.providerId);

  if (!provider) return null;

  // Dummy rating for visual purposes
  const averageRating = 4.5; 

  return (
    <GlassCard className="hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex flex-col h-full">
        <div className="flex-grow">
          <p className="text-sm font-medium text-purple-700">{service.category}</p>
          <h3 className="text-xl font-bold text-gray-800 mt-1">{service.name}</h3>
          <p className="text-gray-600 mt-2">{service.description.substring(0, 100)}...</p>
        </div>
        <div className="mt-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-lg font-bold text-spearmint">R {service.price}</p>
            <StarRating rating={averageRating} />
          </div>
          <Link to={`/profile/${provider.id}`} className="flex items-center space-x-3 group">
            <img src={provider.photo} alt={provider.name} className="w-10 h-10 rounded-full object-cover border-2 border-white" />
            <div>
              <p className="font-semibold text-gray-700 group-hover:text-purple-600">{provider.name}</p>
              <p className="text-sm text-gray-500">{provider.location}</p>
            </div>
          </Link>
        </div>
      </div>
    </GlassCard>
  );
};

export default ServiceCard;
