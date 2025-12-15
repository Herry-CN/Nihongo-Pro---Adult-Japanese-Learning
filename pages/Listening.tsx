import React, { useState, useEffect } from 'react';
import { LISTENING_EXERCISES } from '../services/mockData';
import { calculateExerciseScore } from '../services/logic';
import { Play, Pause, RotateCcw, CheckCircle, AlertCircle, Volume2 } from 'lucide-react';
import { Question } from '../types';

export const Listening: React.FC = () => {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{[key: string]: number}>({});
  const [showResults, setShowResults] = useState(false);
  
  const activeExercise = LISTENING_EXERCISES.find(e => e.id === selectedExerciseId);

  // Stop audio when unmounting or switching exercises
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
    };
  }, [selectedExerciseId]);

  const handlePlay = (text: string) => {
    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9; // Slightly slower for learners
    utterance.onend = () => setIsPlaying(false);
    
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);
  };

  const handleAnswer = (questionId: string, optionIndex: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Volume2 className="text-indigo-600" />
          Listening Training
        </h2>
        <p className="text-slate-500">Practice your listening skills with AI-generated audio conversations.</p>
      </div>

      {!activeExercise ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {LISTENING_EXERCISES.map(exercise => (
            <div 
              key={exercise.id}
              onClick={() => setSelectedExerciseId(exercise.id)}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 cursor-pointer transition-all hover:shadow-md group"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded">{exercise.level}</span>
                <Play size={20} className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{exercise.title}</h3>
              <p className="text-slate-500 text-sm">{exercise.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
          {/* Player Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center space-y-6 sticky top-6">
              <div className="w-24 h-24 bg-indigo-50 rounded-full mx-auto flex items-center justify-center text-indigo-600">
                {isPlaying ? (
                  <div className="flex gap-1">
                    <div className="w-1.5 h-6 bg-indigo-600 animate-pulse"></div>
                    <div className="w-1.5 h-10 bg-indigo-600 animate-pulse delay-75"></div>
                    <div className="w-1.5 h-6 bg-indigo-600 animate-pulse delay-150"></div>
                  </div>
                ) : (
                   <Volume2 size={40} />
                )}
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-slate-900">{activeExercise.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{activeExercise.description}</p>
              </div>

              <button
                onClick={() => handlePlay(activeExercise.transcript)}
                className={`w-full py-3 rounded-full flex items-center justify-center gap-2 font-bold text-white transition-all ${isPlaying ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl'}`}
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                {isPlaying ? 'Pause Audio' : 'Play Audio'}
              </button>

              {showResults && (
                <div className="pt-4 border-t border-slate-100 text-left text-sm">
                  <p className="font-bold text-slate-700 mb-2">Transcript:</p>
                  <p className="text-slate-600 leading-relaxed">{activeExercise.transcript}</p>
                </div>
              )}
              
              <button 
                onClick={() => {
                   setShowResults(false);
                   setUserAnswers({});
                   setSelectedExerciseId(null);
                }}
                className="text-slate-400 hover:text-slate-600 text-sm flex items-center justify-center gap-1 mx-auto"
              >
                <RotateCcw size={14} /> Back to List
              </button>
            </div>
          </div>

          {/* Questions Column */}
          <div className="lg:col-span-2 space-y-6">
            {activeExercise.questions.map((q, qIdx) => (
              <div key={q.id} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-800 mb-4 flex gap-2">
                  <span className="bg-slate-100 text-slate-600 w-6 h-6 rounded flex items-center justify-center text-sm">{qIdx + 1}</span>
                  {q.text}
                </h4>
                
                <div className="space-y-3">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = userAnswers[q.id] === optIdx;
                    const isCorrect = q.correctAnswer === optIdx;
                    
                    let className = "w-full p-4 rounded-lg border-2 text-left transition-all flex justify-between items-center ";
                    
                    if (showResults) {
                      if (isCorrect) className += "border-green-500 bg-green-50 text-green-700";
                      else if (isSelected && !isCorrect) className += "border-red-300 bg-red-50 text-red-700 opacity-60";
                      else className += "border-slate-100 text-slate-400 opacity-50";
                    } else {
                      if (isSelected) className += "border-indigo-600 bg-indigo-50 text-indigo-700 font-medium";
                      else className += "border-slate-100 hover:border-indigo-200 text-slate-600";
                    }

                    return (
                      <button
                        key={optIdx}
                        onClick={() => handleAnswer(q.id, optIdx)}
                        disabled={showResults}
                        className={className}
                      >
                        {opt}
                        {showResults && isCorrect && <CheckCircle size={20} className="text-green-600" />}
                        {showResults && isSelected && !isCorrect && <AlertCircle size={20} className="text-red-500" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {!showResults ? (
              <button
                onClick={() => setShowResults(true)}
                disabled={Object.keys(userAnswers).length !== activeExercise.questions.length}
                className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Check Answers
              </button>
            ) : (
              <div className="bg-indigo-900 text-white p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-indigo-200 text-sm uppercase font-bold tracking-wider">Your Score</p>
                  <p className="text-3xl font-bold">{calculateExerciseScore(activeExercise.questions, userAnswers).correct} / {activeExercise.questions.length}</p>
                </div>
                <button 
                  onClick={() => {
                    setShowResults(false);
                    setUserAnswers({});
                  }}
                  className="bg-white text-indigo-900 px-6 py-2 rounded-lg font-bold hover:bg-indigo-50 transition-colors"
                >
                  Retry
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};