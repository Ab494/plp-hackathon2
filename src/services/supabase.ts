// Enhanced Supabase service with real authentication integration
import { supabase } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  tier: 'free' | 'premium';
  questionsUsedToday: number;
  createdAt: string;
}

interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  lastReviewed: string | null;
  deckId: string;
}

interface Deck {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  createdAt: string;
  userId: string;
}

class EnhancedSupabaseService {
  private flashcards: Flashcard[] = [];
  private decks: Deck[] = [];

  constructor() {
    this.loadMockData();
  }

  private loadMockData() {
    // Mock deck data
    const mockDeck: Deck = {
      id: 'deck-1',
      name: 'Biology Basics',
      description: 'Fundamental concepts in biology including cell structure, photosynthesis, and genetics',
      cardCount: 5,
      createdAt: new Date().toISOString(),
      userId: 'user-1',
    };
    this.decks.push(mockDeck);

    // Mock flashcard data
    const mockCards: Flashcard[] = [
      {
        id: 'card-1',
        front: 'What is photosynthesis?',
        back: 'The process by which plants convert light energy into chemical energy (glucose) using carbon dioxide and water',
        difficulty: 'medium',
        lastReviewed: null,
        deckId: 'deck-1',
      },
      {
        id: 'card-2',
        front: 'What is mitosis?',
        back: 'Cell division that results in two identical diploid daughter cells, essential for growth and repair',
        difficulty: 'hard',
        lastReviewed: null,
        deckId: 'deck-1',
      },
      {
        id: 'card-3',
        front: 'What is DNA?',
        back: 'Deoxyribonucleic acid - the hereditary material that contains genetic instructions for all living organisms',
        difficulty: 'easy',
        lastReviewed: null,
        deckId: 'deck-1',
      },
      {
        id: 'card-4',
        front: 'What is the function of ribosomes?',
        back: 'Ribosomes are cellular structures responsible for protein synthesis by translating mRNA into proteins',
        difficulty: 'medium',
        lastReviewed: null,
        deckId: 'deck-1',
      },
      {
        id: 'card-5',
        front: 'What is cellular respiration?',
        back: 'The process by which cells break down glucose to produce ATP (energy) using oxygen',
        difficulty: 'medium',
        lastReviewed: null,
        deckId: 'deck-1',
      },
    ];
    this.flashcards.push(...mockCards);
  }

  async getDecks(userId: string): Promise<Deck[]> {
    // In production, this would query Supabase
    // For now, return mock data for any authenticated user
    return this.decks;
  }

  async createDeck(name: string, description: string, userId: string): Promise<Deck> {
    const newDeck: Deck = {
      id: `deck-${Date.now()}`,
      name,
      description,
      cardCount: 0,
      createdAt: new Date().toISOString(),
      userId,
    };
    this.decks.push(newDeck);
    return newDeck;
  }

  async getFlashcards(deckId: string): Promise<Flashcard[]> {
    return this.flashcards.filter(card => card.deckId === deckId);
  }

  async createFlashcard(front: string, back: string, deckId: string): Promise<Flashcard> {
    const newCard: Flashcard = {
      id: `card-${Date.now()}`,
      front,
      back,
      difficulty: 'medium',
      lastReviewed: null,
      deckId,
    };
    this.flashcards.push(newCard);
    
    // Update deck card count
    const deck = this.decks.find(d => d.id === deckId);
    if (deck) {
      deck.cardCount += 1;
    }
    
    return newCard;
  }

  async askAI(question: string): Promise<string> {
    // Mock AI response - in production, this would call OpenAI or Hugging Face API
    const responses = [
      "That's a great question! Based on the information provided, I can help explain this concept step by step. Let me break it down into manageable parts that will help you understand and remember this material better.",
      "Let me help you understand this concept. This topic involves several key components that work together, and I'll explain each one to give you a comprehensive understanding.",
      "This is an important concept to master. Here's how I would approach learning this material: First, let's establish the foundation, then build upon it with specific examples and applications.",
      "Excellent question! This relates to fundamental principles that are worth exploring in detail. I'll provide you with a clear explanation and some study tips to help you remember this information.",
      "I'd be happy to help you with this! This concept is often challenging for students, so let me explain it in a way that makes it easier to understand and apply in your studies.",
    ];
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const baseResponse = responses[Math.floor(Math.random() * responses.length)];
    return `${baseResponse}\n\nRegarding your question: "${question}"\n\nThis is a mock AI response for demonstration purposes. In a production environment, this would connect to a real AI service like OpenAI's GPT or Hugging Face's models to provide detailed, accurate answers to your study questions.`;
  }

  async getUserProfile(userId: string): Promise<User | null> {
    // In production, this would fetch from user_profiles table
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    return {
      id: user.id,
      email: user.email || '',
      tier: 'free', // Default tier
      questionsUsedToday: 0,
      createdAt: user.created_at || new Date().toISOString(),
    };
  }

  async updateUserTier(userId: string, tier: 'free' | 'premium'): Promise<void> {
    // In production, this would update the user_profiles table
    console.log(`Updated user ${userId} to ${tier} tier`);
  }

  async incrementQuestionCount(userId: string): Promise<void> {
    // In production, this would update the user's question count
    console.log(`Incremented question count for user ${userId}`);
  }
}

export const SupabaseService = new EnhancedSupabaseService();