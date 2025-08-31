export interface User {
  id: string;
  email: string;
  tier: 'free' | 'premium';
  questionsUsedToday: number;
  createdAt: string;
  name?: string;
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
}