import React, { useState, useEffect } from 'react';
import { Plus, BookOpen, TrendingUp, Clock, Star, Calendar } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SupabaseService } from '../services/supabase';
import { CreateDeckModal } from '../components/CreateDeckModal';

interface Deck {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  createdAt: string;
  userId: string;
}

interface DashboardPageProps {
  onStudyDeck: (deckId: string) => void;
}

export function DashboardPage({ onStudyDeck }: DashboardPageProps) {
  const { user } = useAuth();
  const [decks, setDecks] = useState<Deck[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDecks();
  }, [user]);

  const loadDecks = async () => {
    if (!user) return;
    
    try {
      const userDecks = await SupabaseService.getDecks(user.id);
      setDecks(userDecks);
    } catch (error) {
      console.error('Failed to load decks:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateDeck = async (name: string, description: string) => {
    if (!user) return;
    
    try {
      const newDeck = await SupabaseService.createDeck(name, description, user.id);
      setDecks(prev => [...prev, newDeck]);
      setShowCreateModal(false);
    } catch (error) {
      console.error('Failed to create deck:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const userTier = user?.tier || 'free';
  const totalCards = decks.reduce((sum, deck) => sum + deck.cardCount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome back, {user?.name || user?.email?.split('@')[0]}! 👋
            </h1>
            <p className="text-gray-600">
              Ready to continue your learning journey? Let's study some flashcards.
            </p>
          </div>
          <div className="mt-4 sm:mt-0">
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Calendar className="h-4 w-4" />
              <span>{new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
          </div>
        </div>
      </div>

      {/* User Profile Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {(user?.name || user?.email || 'S')[0].toUpperCase()}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {user?.name || 'Student'}
              </h3>
              <p className="text-gray-600">{user?.email}</p>
              <div className="flex items-center space-x-2 mt-1">
                {userTier === 'premium' ? (
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-purple-100 to-blue-100 px-2 py-1 rounded-full">
                    <Star className="h-3 w-3 text-purple-600" />
                    <span className="text-xs font-medium text-purple-700">Premium Member</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-1 bg-gray-100 px-2 py-1 rounded-full">
                    <span className="text-xs font-medium text-gray-600">Free Plan</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="mt-4 sm:mt-0 text-right">
            <p className="text-sm text-gray-500">Member since</p>
            <p className="text-sm font-medium text-gray-900">
              {new Date(user?.createdAt || '').toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Study Decks</p>
              <p className="text-2xl font-bold text-gray-900">{decks.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Cards</p>
              <p className="text-2xl font-bold text-gray-900">{totalCards}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Study Streak</p>
              <p className="text-2xl font-bold text-gray-900">7 days</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">AI Questions Today</p>
              <p className="text-2xl font-bold text-gray-900">
                {user?.questionsUsedToday || 0}
                {userTier === 'free' && '/3'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => setShowCreateModal(true)}
            className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all group"
          >
            <Plus className="h-8 w-8 text-gray-400 group-hover:text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-600 group-hover:text-blue-700">
              Create New Deck
            </p>
          </button>
          <button
            onClick={() => {
              if (decks.length > 0) {
                onStudyDeck(decks[0].id);
              }
            }}
            disabled={decks.length === 0}
            className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 transition-all group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <BookOpen className="h-8 w-8 text-blue-600 mx-auto mb-2" />
            <p className="text-sm font-medium text-blue-700">
              {decks.length > 0 ? 'Continue Studying' : 'No Decks Yet'}
            </p>
          </button>
        </div>
      </div>

      {/* Study Decks */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Your Study Decks</h2>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">Create Deck</span>
          </button>
        </div>

        {decks.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border-2 border-dashed border-gray-200">
            <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No study decks yet</h3>
            <p className="text-gray-600 mb-6">Create your first flashcard deck to start studying!</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Create Your First Deck
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {decks.map((deck) => (
              <div
                key={deck.id}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-blue-200 transition-all duration-200 cursor-pointer group"
                onClick={() => onStudyDeck(deck.id)}
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {deck.name}
                  </h3>
                  <div className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-full flex-shrink-0 ml-2">
                    {deck.cardCount} cards
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {deck.description || 'No description provided'}
                </p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>Created {new Date(deck.createdAt).toLocaleDateString()}</span>
                  <span className="text-blue-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Study →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <CreateDeckModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateDeck}
      />
    </div>
  );
}