import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FoodItem } from '../lib/supabase';
import { useCart } from '../contexts/CartContext';
import { Toast } from './Toast';

interface FoodCardProps {
  foodItem: FoodItem;
  restaurantName?: string;
}

export const FoodCard: React.FC<FoodCardProps> = ({ foodItem, restaurantName }) => {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    addToCart({ ...foodItem, quantity: 1, restaurant_name: restaurantName });
    setShowToast(true);
  };

  return (
    <>
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
        <div className="relative h-48 overflow-hidden">
          <img
            src={foodItem.image_url}
            alt={foodItem.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          {foodItem.is_popular && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              Popular
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-800 mb-1">{foodItem.name}</h3>
              {foodItem.category && (
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {foodItem.category}
                </span>
              )}
            </div>
            <div className="text-lg font-bold text-emerald-600">
              ${foodItem.price.toFixed(2)}
            </div>
          </div>

          {foodItem.description && (
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{foodItem.description}</p>
          )}

          <button
            onClick={handleAddToCart}
            className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <Plus size={20} />
            Add to Cart
          </button>
        </div>
      </div>

      {showToast && (
        <Toast
          message={`${foodItem.name} added to cart!`}
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
};
