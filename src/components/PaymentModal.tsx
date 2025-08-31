import React, { useState } from 'react';
import { X, Crown, Check, CreditCard } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  const [loading, setLoading] = useState(false);
  const { upgradeToPremium } = useAuth();

  if (!isOpen) return null;

  const handleUpgrade = async () => {
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(async () => {
      try {
        await upgradeToPremium();
        setLoading(false);
        onClose();
        // Show success message
        alert('Congratulations! You are now a premium member!');
      } catch (error) {
        setLoading(false);
        alert('Payment failed. Please try again.');
      }
    }, 2000);
  };

  const features = [
    'Unlimited AI questions & answers',
    'Advanced study tips & explanations',
    'Personalized study reports',
    'Priority customer support',
    'Early access to new features',
    'Advanced spaced repetition algorithm',
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-2">
              <Crown className="h-6 w-6 text-purple-600" />
              <h2 className="text-2xl font-bold text-gray-900">Upgrade to Premium</h2>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-gray-900 mb-2">
              $9.99<span className="text-lg text-gray-600">/month</span>
            </div>
            <p className="text-gray-600">Unlock unlimited learning potential</p>
          </div>

          <div className="space-y-3 mb-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
            ) : (
              <>
                <CreditCard className="h-5 w-5" />
                <span>Subscribe Now</span>
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 text-center mt-4">
            Cancel anytime. No long-term commitments.
          </p>
        </div>
      </div>
    </div>
  );
}