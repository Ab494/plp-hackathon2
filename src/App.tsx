import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { DashboardPage } from './pages/DashboardPage';
import { FlashcardView } from './components/FlashcardView';
import { ChatBot } from './components/ChatBot';
import { PaymentModal } from './components/PaymentModal';
import { AuthPage } from './pages/AuthPage';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoadingSpinner } from './components/LoadingSpinner';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'dashboard' | 'flashcards' | 'chat'>('dashboard');
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (user) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
      setCurrentView('dashboard');
      setSelectedDeckId(null);
    }
  }, [user]);

  const handleViewChange = (view: 'dashboard' | 'flashcards' | 'chat') => {
    setCurrentView(view);
    if (view !== 'flashcards') {
      setSelectedDeckId(null);
    }
  };

  const handleStudyDeck = (deckId: string) => {
    setSelectedDeckId(deckId);
    setCurrentView('flashcards');
  };

  const handleUpgradeClick = () => {
    setShowPaymentModal(true);
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!isAuthenticated) {
    return <AuthPage onAuthSuccess={handleAuthSuccess} />;
  }

  const userTier = user?.tier || 'free';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <Navbar 
        currentView={currentView}
        onViewChange={handleViewChange}
        onUpgrade={handleUpgradeClick}
      />
      
      <main className="pt-16">
        <ProtectedRoute>
          {currentView === 'dashboard' && (
            <DashboardPage onStudyDeck={handleStudyDeck} />
          )}
          {currentView === 'flashcards' && (
            <FlashcardView deckId={selectedDeckId} />
          )}
          {currentView === 'chat' && (
            <ChatBot userTier={userTier} onUpgrade={handleUpgradeClick} />
          )}
        </ProtectedRoute>
      </main>

      <PaymentModal 
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;