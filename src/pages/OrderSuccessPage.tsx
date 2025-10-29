import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Home, Package } from 'lucide-react';

export const OrderSuccessPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderId = location.state?.orderId;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <div className="bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 animate-bounce">
            <CheckCircle className="text-emerald-600" size={56} />
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-lg text-gray-600 mb-8">
            Thank you for your order. Your delicious meal is being prepared and will be on its way soon!
          </p>

          {orderId && (
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 mb-8">
              <div className="flex items-center justify-center gap-2 mb-2">
                <Package className="text-gray-600" size={20} />
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  Order ID
                </p>
              </div>
              <p className="text-2xl font-mono font-bold text-gray-800">
                {orderId.slice(0, 8)}
              </p>
            </div>
          )}

          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">What happens next?</h2>
            <div className="space-y-3 text-left">
              <div className="flex items-start gap-3">
                <div className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  1
                </div>
                <p className="text-gray-700">Your order is being prepared at the restaurant</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  2
                </div>
                <p className="text-gray-700">A driver will pick up your order</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="bg-emerald-500 text-white rounded-full w-6 h-6 flex items-center justify-center flex-shrink-0 text-sm font-bold">
                  3
                </div>
                <p className="text-gray-700">Your food will arrive in 30-45 minutes</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/')}
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2 mx-auto"
          >
            <Home size={20} />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};
