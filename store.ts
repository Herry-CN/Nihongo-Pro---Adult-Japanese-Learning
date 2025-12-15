import { create } from 'zustand';
import { User, JLPTLevel } from './types';

interface ScoreRecord {
  date: string;
  score: number;
}

interface AppState {
  isAuthenticated: boolean;
  user: User;
  
  // Stats tracking for Phase 4
  writingScores: ScoreRecord[];
  speakingScores: ScoreRecord[];

  login: (email: string, name: string) => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<User>) => void;
  addXP: (amount: number) => void;
  updateStudyTime: (minutes: number) => void;
  
  // New actions
  addWritingScore: (score: number) => void;
  addSpeakingScore: (score: number) => void;
}

const DEFAULT_USER: User = {
  id: '1',
  name: 'Alex-san',
  email: 'alex@example.com',
  level: 'N5',
  streak: 5,
  xp: 1250,
  dailyGoalMinutes: 30,
  todayStudyTime: 12,
};

// Mock historical data for visualization
const MOCK_WRITING_SCORES: ScoreRecord[] = [
  { date: 'Mon', score: 65 },
  { date: 'Tue', score: 70 },
  { date: 'Wed', score: 68 },
];

const MOCK_SPEAKING_SCORES: ScoreRecord[] = [
  { date: 'Mon', score: 50 },
  { date: 'Tue', score: 55 },
  { date: 'Wed', score: 60 },
];

export const useStore = create<AppState>((set) => ({
  isAuthenticated: false,
  user: DEFAULT_USER,
  writingScores: MOCK_WRITING_SCORES,
  speakingScores: MOCK_SPEAKING_SCORES,
  
  login: (email, name) => set({ 
    isAuthenticated: true,
    user: { ...DEFAULT_USER, email, name }
  }),

  logout: () => set({ isAuthenticated: false }),

  updateUserProfile: (updates) => set((state) => ({
    user: { ...state.user, ...updates }
  })),

  addXP: (amount) => set((state) => ({ 
    user: { ...state.user, xp: state.user.xp + amount } 
  })),

  updateStudyTime: (minutes) => set((state) => ({ 
    user: { ...state.user, todayStudyTime: state.user.todayStudyTime + minutes } 
  })),

  addWritingScore: (score) => set((state) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    return {
      writingScores: [...state.writingScores, { date: today, score }]
    };
  }),

  addSpeakingScore: (score) => set((state) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'short' });
    return {
      speakingScores: [...state.speakingScores, { date: today, score }]
    };
  }),
}));