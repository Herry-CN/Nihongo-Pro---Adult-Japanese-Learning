
export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1';

export interface User {
  id: string;
  name: string;
  email: string;
  level: JLPTLevel;
  streak: number;
  xp: number;
  dailyGoalMinutes: number;
  todayStudyTime: number;
  avatarUrl?: string;
}

export interface Kana {
  char: string;
  romaji: string;
  type: 'hiragana' | 'katakana';
}

export interface Vocabulary {
  id: string;
  word: string;
  kana: string;
  romaji: string;
  meaning: string;
  level: JLPTLevel;
  exampleSentence?: string;
  exampleTranslation?: string;
}

export interface GrammarPoint {
  id: string;
  title: string;
  structure: string;
  explanation: string;
  level: JLPTLevel;
  example: string;
}

export interface CourseUnit {
  id: string;
  title: string;
  description: string;
  level: JLPTLevel;
  lessons: number;
  completed: number;
  status: 'locked' | 'available' | 'completed';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number; // index of the correct option
}

export interface ListeningExercise {
  id: string;
  title: string;
  level: JLPTLevel;
  description: string;
  transcript: string;
  questions: Question[];
}

export interface ReadingMaterial {
  id: string;
  title: string;
  level: JLPTLevel;
  content: string;
  translation?: string;
  questions: Question[];
}

export interface Exam {
  id: string;
  title: string;
  level: JLPTLevel;
  durationMinutes: number;
  sections: {
    name: string;
    questions: Question[];
  }[];
}

// New Types for Phase 4

export interface SpeakingLesson {
  id: string;
  title: string;
  level: JLPTLevel;
  sentences: {
    id: string;
    japanese: string;
    romaji: string;
    english: string;
  }[];
}
