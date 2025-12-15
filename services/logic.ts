import { Exam, Question } from '../types';

// --- Exam Logic ---
export const calculateExamScore = (
  exam: Exam, 
  answers: {[key: string]: number}
) => {
  let totalQuestions = 0;
  let correct = 0;
  
  exam.sections.forEach(sec => {
    sec.questions.forEach(q => {
      totalQuestions++;
      if (answers[q.id] === q.correctAnswer) correct++;
    });
  });

  const percentage = totalQuestions === 0 ? 0 : Math.round((correct / totalQuestions) * 100);
  return { correct, totalQuestions, percentage, passed: percentage >= 60 };
};

// --- Listening/Reading Logic ---
export const calculateExerciseScore = (
  questions: Question[],
  answers: {[key: string]: number}
) => {
  let correct = 0;
  questions.forEach(q => {
    if (answers[q.id] === q.correctAnswer) correct++;
  });
  return {
    correct,
    total: questions.length,
    percentage: questions.length === 0 ? 0 : Math.round((correct / questions.length) * 100)
  };
};

// --- Speaking Logic ---
export const evaluateSpeakingScore = (targetText: string, spokenText: string): { score: number, message: string } => {
  if (!targetText || !spokenText) return { score: 0, message: 'No input detected' };

  // Normalize: remove punctuation, spaces, and ensure consistent case if romaji provided
  const normalize = (s: string) => s.replace(/[、。！？\s,.?!]/g, '').toLowerCase();
  
  const target = normalize(targetText);
  const input = normalize(spokenText);
  
  // Basic similarity algorithm (Simple Match Ratio for prototype)
  // In a real app, Levenshtein distance would be imported here
  let matchCount = 0;
  const minLen = Math.min(target.length, input.length);
  const maxLen = Math.max(target.length, input.length);

  if (maxLen === 0) return { score: 0, message: "Empty text" };

  for(let i=0; i<minLen; i++) {
      if(target[i] === input[i]) matchCount++;
  }
  
  // Exact match bonus
  if (target === input) matchCount = maxLen;
  
  let score = Math.round((matchCount / maxLen) * 100);

  let message = "Keep trying!";
  if (score > 80) message = "Excellent pronunciation!";
  else if (score > 50) message = "Good effort, try to match the intonation.";

  return { score, message };
};
