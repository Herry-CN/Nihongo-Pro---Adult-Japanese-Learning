import React, { useState, useEffect } from 'react';
import { MOCK_EXAM } from '../services/mockData';
import { calculateExamScore } from '../services/logic';
import { Timer, CheckSquare, ChevronRight, AlertTriangle } from 'lucide-react';

export const Exam: React.FC = () => {
  const [status, setStatus] = useState<'intro' | 'active' | 'finished'>('intro');
  const [timeLeft, setTimeLeft] = useState(MOCK_EXAM.durationMinutes * 60);
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<{[key: string]: number}>({});

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    if (status === 'active' && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
             setStatus('finished');
             return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [status, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (qId: string, aIdx: number) => {
    setAnswers(prev => ({ ...prev, [qId]: aIdx }));
  };

  const activeSection = MOCK_EXAM.sections[currentSectionIndex];
  
  const allQuestionsAnswered = () => {
      let totalQ = 0;
      let answeredQ = 0;
       MOCK_EXAM.sections.forEach(sec => {
          sec.questions.forEach(q => {
              totalQ++;
              if (answers[q.id] !== undefined) answeredQ++;
          })
       });
       return totalQ === answeredQ;
  }

  // --- Render Views ---

  if (status === 'intro') {
    return (
      <div className="max-w-2xl mx-auto py-12 text-center space-y-8">
        <div className="w-24 h-24 bg-red-100 rounded-full mx-auto flex items-center justify-center text-red-600 mb-6">
          <AlertTriangle size={40} />
        </div>
        <div>
           <h2 className="text-3xl font-bold text-slate-900 mb-4">{MOCK_EXAM.title}</h2>
           <p className="text-slate-600 text-lg">
             This mock exam simulates the actual JLPT structure. 
             You will have <span className="font-bold text-slate-900">{MOCK_EXAM.durationMinutes} minutes</span> to complete {MOCK_EXAM.sections.length} sections.
           </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 text-left max-w-md mx-auto space-y-4">
           <h3 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Exam Sections:</h3>
           {MOCK_EXAM.sections.map((sec, i) => (
             <div key={i} className="flex justify-between text-slate-600">
               <span>{i + 1}. {sec.name}</span>
               <span>{sec.questions.length} questions</span>
             </div>
           ))}
        </div>

        <button 
          onClick={() => setStatus('active')}
          className="px-8 py-4 bg-red-600 text-white text-lg font-bold rounded-full hover:bg-red-700 shadow-lg hover:shadow-red-200/50 transition-all"
        >
          Start Exam
        </button>
      </div>
    );
  }

  if (status === 'finished') {
    const { correct, totalQuestions, percentage, passed } = calculateExamScore(MOCK_EXAM, answers);

    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-8 animate-fade-in">
        <h2 className="text-3xl font-bold text-slate-900">Exam Completed</h2>
        
        <div className={`p-8 rounded-2xl border-2 ${passed ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
           <p className="text-sm font-bold uppercase tracking-wider mb-2 text-slate-500">Result</p>
           <p className={`text-5xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-red-600'}`}>
             {passed ? 'PASSED' : 'FAILED'}
           </p>
           <p className="text-2xl font-bold text-slate-800">{correct} / {totalQuestions} Correct</p>
           <p className="text-slate-500 mt-2">({percentage}%)</p>
        </div>

        <button 
          onClick={() => {
            setStatus('intro');
            setAnswers({});
            setTimeLeft(MOCK_EXAM.durationMinutes * 60);
            setCurrentSectionIndex(0);
          }}
          className="px-6 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
       {/* Header */}
       <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between mb-6">
          <div>
            <h2 className="font-bold text-slate-900">{MOCK_EXAM.title}</h2>
            <p className="text-sm text-slate-500">Section: {activeSection.name}</p>
          </div>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg font-mono font-bold text-xl ${timeLeft < 300 ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-700'}`}>
            <Timer size={20} />
            {formatTime(timeLeft)}
          </div>
       </div>

       <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Main Question Area */}
          <div className="flex-1 overflow-y-auto space-y-8 pb-20">
             {activeSection.questions.map((q, i) => (
               <div key={q.id} className="bg-white p-6 rounded-xl border border-slate-200">
                  <div className="flex gap-4">
                     <span className="font-bold text-slate-400 text-lg">Q{i + 1}</span>
                     <div className="flex-1">
                        <p className="text-lg font-medium text-slate-900 mb-4">{q.text}</p>
                        <div className="space-y-3">
                           {q.options.map((opt, idx) => (
                             <label 
                                key={idx} 
                                className={`flex items-center p-4 rounded-lg border cursor-pointer transition-all ${answers[q.id] === idx ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-slate-200 hover:bg-slate-50'}`}
                             >
                                <input 
                                  type="radio" 
                                  name={q.id} 
                                  checked={answers[q.id] === idx} 
                                  onChange={() => handleAnswer(q.id, idx)}
                                  className="w-4 h-4 text-indigo-600 border-slate-300 focus:ring-indigo-500"
                                />
                                <span className="ml-3 text-slate-700">{opt}</span>
                             </label>
                           ))}
                        </div>
                     </div>
                  </div>
               </div>
             ))}
          </div>

          {/* Section Nav */}
          <div className="w-64 hidden lg:block space-y-4">
             <div className="bg-white p-4 rounded-xl border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4 text-sm uppercase">Sections</h3>
                <div className="space-y-2">
                   {MOCK_EXAM.sections.map((sec, i) => (
                     <button
                        key={i}
                        onClick={() => setCurrentSectionIndex(i)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center justify-between ${currentSectionIndex === i ? 'bg-indigo-50 text-indigo-700 font-bold' : 'text-slate-600 hover:bg-slate-50'}`}
                     >
                        <span>{sec.name}</span>
                        {currentSectionIndex === i && <ChevronRight size={16} />}
                     </button>
                   ))}
                </div>
             </div>

             <button 
                onClick={() => {
                    if (confirm("Are you sure you want to finish the exam?")) {
                        setStatus('finished');
                    }
                }}
                className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-colors ${allQuestionsAnswered() ? 'bg-green-600 hover:bg-green-700' : 'bg-slate-400 hover:bg-slate-500'}`}
             >
                <div className="flex items-center justify-center gap-2">
                    <CheckSquare size={18} />
                    Finish Exam
                </div>
             </button>
          </div>
       </div>
    </div>
  );
};