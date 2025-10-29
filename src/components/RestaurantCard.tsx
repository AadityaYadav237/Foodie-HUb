import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';
import { Restaurant } from '../lib/supabase';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1">
          <Star className="text-amber-400 fill-amber-400" size={16} />
          <span className="text-sm font-semibold text-gray-800">{restaurant.rating}</span>
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 mb-1 group-hover:text-emerald-600 transition-colors">
          {restaurant.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3">{restaurant.cuisine}</p>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Clock size={16} />
          <span>{restaurant.delivery_time}</span>
        </div>
      </div>
    </Link>
  );
};
