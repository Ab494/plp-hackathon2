import React, { useState, useEffect } from 'react';
import { ArrowLeft, Plus, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { SupabaseService } from '../services/supabase';
import { CreateCardModal } from './CreateCardModal';

interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  lastReviewed: string | null;
  deckId: string;
}

interface FlashcardViewProps {
  deckId: string | null;
}

export function FlashcardView({ deckId }: FlashcardViewProps) {
  const { user } = useAuth();
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (deckId) {
      loadCards();
    }
  }, [deckId]);

  const loadCards = async () => {
    if (!deckId) return;
    
    try {
      const deckCards = await SupabaseService.getFlashcards(deckId);
      setCards(deckCards);
      setCurrentIndex(0);
      setIsFlipped(false);
    } catch (error) {
      console.error('Failed to load cards:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateCard = async (front: string, back: string) => {
    if (!deckId) return;
    
    try {
      const newCard = await SupabaseService.createFlashcard(front, back, deckId);
      setCards(prev => [...prev, newCard]);
      setShowCreateModal(false);
    } catch (error) {
      console.error('Failed to create card:', error);
    }
  };

  const nextCard = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const previousCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  const resetSession = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  if (!deckId) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">No deck selected</h2>
          <p className="text-gray-600">Please select a deck from the dashboard to start studying.</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
          <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No flashcards yet</h3>
          <p className="text-gray-600 mb-6">Create your first flashcard to start studying!</p>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 mx-auto"
          >
            <Plus className="h-4 w-4" />
            <span>Create Flashcard</span>
          </button>
        </div>

        <CreateCardModal
          isOpen={showCreateModal}
          onClose={() => setShowCreateModal(false)}
          onSubmit={handleCreateCard}
        />
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => window.history.back()}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Study Session</h1>
            <p className="text-gray-600">
              Card {currentIndex + 1} of {cards.length}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={resetSession}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all"
            title="Reset session"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            onClick={() => setShowCreateModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Card</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${((currentIndex + 1) / cards.length) * 100}%` }}
        ></div>
      </div>

      {/* Flashcard */}
      <div className="flex justify-center mb-8">
        <div className="flashcard-container" onClick={flipCard}>
          <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
            <div className="flashcard-front">
              <div className="flashcard-content">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Question</h3>
                  <p className="text-xl text-gray-800">{currentCard.front}</p>
                </div>
                <div className="absolute bottom-4 right-4 text-sm text-gray-400">
                  Click to flip
                </div>
              </div>
            </div>
            <div className="flashcard-back">
              <div className="flashcard-content">
                <div className="text-center">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Answer</h3>
                  <p className="text-xl text-gray-800">{currentCard.back}</p>
                </div>
                <div className="absolute bottom-4 right-4 text-sm text-gray-400">
                  Click to flip back
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center space-x-4">
        <button
          onClick={previousCard}
          disabled={currentIndex === 0}
          className="p-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        
        <div className="text-sm text-gray-600 min-w-[100px] text-center">
          {currentIndex + 1} / {cards.length}
        </div>
        
        <button
          onClick={nextCard}
          disabled={currentIndex === cards.length - 1}
          className="p-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <CreateCardModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateCard}
      />
    </div>
  );
}