import React, { useState } from 'react';
import { READING_ARTICLES } from '../services/mockData';
import { calculateExerciseScore } from '../services/logic';
import { BookOpen, HelpCircle, CheckCircle, ArrowLeft } from 'lucide-react';

export const Reading: React.FC = () => {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [showTranslation, setShowTranslation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<{[key: string]: number}>({});
  const [showResults, setShowResults] = useState(false);

  const activeArticle = READING_ARTICLES.find(a => a.id === selectedArticleId);

  const handleAnswer = (questionId: string, optionIndex: number) => {
    if (showResults) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
  };

  if (!activeArticle) {
    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BookOpen className="text-indigo-600" />
            Reading Practice
          </h2>
          <p className="text-slate-500">Read Japanese articles and answer comprehension questions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {READING_ARTICLES.map(article => (
            <div 
              key={article.id}
              onClick={() => {
                setSelectedArticleId(article.id);
                setShowTranslation(false);
                setUserAnswers({});
                setShowResults(false);
              }}
              className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 cursor-pointer transition-all hover:shadow-md group"
            >
              <div className="flex justify-between items-start mb-4">
                 <span className={`text-xs font-bold px-2 py-1 rounded uppercase
                    ${article.level === 'N5' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}
                  `}>
                    {article.level}
                 </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 font-jp">{article.title}</h3>
              <p className="text-slate-500 line-clamp-2 text-sm font-jp opacity-70">{article.content}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <button 
          onClick={() => setSelectedArticleId(null)}
          className="text-slate-500 hover:text-slate-900 flex items-center gap-2 font-medium"
        >
          <ArrowLeft size={18} /> Back to Library
        </button>
        <div className="flex items-center gap-3">
           <button 
             onClick={() => setShowTranslation(!showTranslation)}
             className={`text-sm px-4 py-2 rounded-lg border font-medium transition-colors ${showTranslation ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600'}`}
           >
             {showTranslation ? 'Hide Translation' : 'Show Translation'}
           </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-hidden">
        {/* Article Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-y-auto p-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-6 font-jp">{activeArticle.title}</h1>
            
            <div className="prose prose-lg max-w-none text-slate-800 font-jp leading-loose">
                {activeArticle.content.split('\n').map((para, i) => (
                    <p key={i}>{para}</p>
                ))}
            </div>

            {showTranslation && activeArticle.translation && (
                <div className="mt-8 pt-8 border-t border-slate-100 animate-fade-in">
                    <h4 className="text-sm font-bold text-slate-400 uppercase mb-4">English Translation</h4>
                    <p className="text-slate-600 leading-relaxed">{activeArticle.translation}</p>
                </div>
            )}
        </div>

        {/* Question Section */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 overflow-y-auto p-8 flex flex-col">
             <div className="flex-1 space-y-8">
                {activeArticle.questions.map((q, i) => (
                    <div key={q.id}>
                        <h4 className="font-bold text-slate-900 mb-3 flex gap-2">
                             <span className="text-indigo-600">{i + 1}.</span> {q.text}
                        </h4>
                        <div className="space-y-2 pl-4">
                            {q.options.map((opt, idx) => {
                                const isSelected = userAnswers[q.id] === idx;
                                const isCorrect = q.correctAnswer === idx;
                                
                                let styles = "w-full text-left p-3 rounded-lg text-sm border transition-all ";
                                
                                if (showResults) {
                                    if (isCorrect) styles += "bg-green-100 border-green-200 text-green-800 font-bold";
                                    else if (isSelected && !isCorrect) styles += "bg-red-50 border-red-200 text-red-600";
                                    else styles += "bg-white border-slate-200 text-slate-400 opacity-60";
                                } else {
                                    if (isSelected) styles += "bg-indigo-600 border-indigo-600 text-white shadow-sm";
                                    else styles += "bg-white border-slate-200 text-slate-700 hover:border-indigo-300";
                                }

                                return (
                                    <button 
                                        key={idx}
                                        onClick={() => handleAnswer(q.id, idx)}
                                        disabled={showResults}
                                        className={styles}
                                    >
                                        {opt}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                ))}
             </div>

             <div className="mt-8 pt-6 border-t border-slate-200">
                {!showResults ? (
                    <button
                        onClick={() => setShowResults(true)}
                        disabled={Object.keys(userAnswers).length !== activeArticle.questions.length}
                        className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-md transition-all"
                    >
                        Submit Answers
                    </button>
                ) : (
                    <div className="text-center">
                        <p className="text-lg font-bold text-slate-800 mb-2">
                            You scored {calculateExerciseScore(activeArticle.questions, userAnswers).correct} out of {activeArticle.questions.length}
                        </p>
                        <button 
                            onClick={() => {
                                setShowResults(false);
                                setUserAnswers({});
                            }}
                            className="text-indigo-600 font-medium hover:text-indigo-800"
                        >
                            Try Again
                        </button>
                    </div>
                )}
             </div>
        </div>
      </div>
    </div>
  );
};