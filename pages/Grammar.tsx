import React, { useState } from 'react';
import { GRAMMAR_POINTS } from '../services/mockData';
import { explainGrammar } from '../services/geminiService';
import { ChevronDown, ChevronUp, Sparkles, Book } from 'lucide-react';

export const Grammar: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [aiExplanation, setAiExplanation] = useState<{[key: string]: string}>({});
  const [loading, setLoading] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const handleAiExplain = async (e: React.MouseEvent, point: any) => {
    e.stopPropagation();
    if (aiExplanation[point.id]) return;

    setLoading(point.id);
    try {
        // Construct a query for the grammar point
        const query = `${point.title} - ${point.structure}`;
        const result = await explainGrammar(query);
        setAiExplanation(prev => ({ ...prev, [point.id]: result }));
    } catch (err) {
        console.error(err);
    } finally {
        setLoading(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Grammar Library</h2>
          <p className="text-slate-500">Master Japanese sentence structures.</p>
        </div>
      </div>

      <div className="space-y-4">
        {GRAMMAR_POINTS.map((point) => (
            <div 
                key={point.id} 
                className={`bg-white border rounded-xl overflow-hidden transition-all duration-300 ${expandedId === point.id ? 'shadow-md border-indigo-200' : 'border-slate-200'}`}
            >
                <div 
                    onClick={() => toggleExpand(point.id)}
                    className="p-6 cursor-pointer flex items-center justify-between hover:bg-slate-50 transition-colors"
                >
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">
                            {point.level}
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-slate-800">{point.title}</h3>
                            <p className="text-slate-500 text-sm">{point.structure}</p>
                        </div>
                    </div>
                    {expandedId === point.id ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
                </div>

                {expandedId === point.id && (
                    <div className="px-6 pb-6 bg-slate-50/50 border-t border-slate-100">
                        <div className="pt-4 space-y-4">
                            <div>
                                <h4 className="text-sm font-semibold text-slate-700 uppercase mb-2">Explanation</h4>
                                <p className="text-slate-600 leading-relaxed">{point.explanation}</p>
                            </div>
                            
                            <div className="bg-white p-4 rounded-lg border border-slate-200">
                                <h4 className="text-sm font-semibold text-slate-700 uppercase mb-2">Example</h4>
                                <p className="text-lg font-jp text-slate-800">{point.example}</p>
                            </div>

                            {/* AI Section */}
                            <div className="mt-6 pt-4 border-t border-slate-200">
                                {!aiExplanation[point.id] ? (
                                    <button 
                                        onClick={(e) => handleAiExplain(e, point)}
                                        disabled={loading === point.id}
                                        className="flex items-center gap-2 text-indigo-600 text-sm font-medium hover:text-indigo-700 transition-colors"
                                    >
                                        <Sparkles size={16} />
                                        {loading === point.id ? 'Generating detailed explanation...' : 'Ask AI for detailed breakdown & more examples'}
                                    </button>
                                ) : (
                                    <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                                        <div className="flex items-center gap-2 mb-3 text-indigo-800 font-semibold">
                                            <Sparkles size={16} />
                                            <span>AI Tutor Explanation</span>
                                        </div>
                                        <div className="prose prose-sm prose-indigo max-w-none text-slate-700 whitespace-pre-line">
                                            {aiExplanation[point.id]}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        ))}
      </div>
    </div>
  );
};