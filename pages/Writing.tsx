import React, { useState } from 'react';
import { checkWriting } from '../services/geminiService';
import { PenTool, Send, RefreshCw, AlertCircle, CheckCircle } from 'lucide-react';
import { useStore } from '../store';

export const Writing: React.FC = () => {
  const [topic, setTopic] = useState('My hobbies');
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const addWritingScore = useStore(state => state.addWritingScore);
  const addXP = useStore(state => state.addXP);

  const handleSubmit = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await checkWriting(text, topic);
      const parsed = JSON.parse(response);
      setResult(parsed);
      
      // Save score to stats
      if (parsed.score) {
          addWritingScore(parsed.score);
          addXP(20);
      }
    } catch (err) {
      setError("Failed to analyze text. Please check your API key or try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 h-[calc(100vh-8rem)]">
      <div className="flex flex-col space-y-4">
        <div>
           <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <PenTool className="text-indigo-600" /> Writing Practice
           </h2>
           <p className="text-slate-500">Write about a topic and get instant AI feedback.</p>
        </div>

        <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Topic</label>
            <input 
                type="text" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                placeholder="e.g., My Hobbies, Travel plans..."
            />
        </div>

        <div className="flex-1 flex flex-col space-y-2">
            <label className="text-sm font-medium text-slate-700">Your Text (Japanese)</label>
            <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="flex-1 w-full p-4 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none resize-none font-jp text-lg leading-relaxed"
                placeholder="趣味は..."
            />
        </div>

        <button 
            onClick={handleSubmit}
            disabled={loading || !text}
            className={`
                w-full py-3 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all
                ${loading || !text ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}
            `}
        >
            {loading ? <RefreshCw className="animate-spin" /> : <Send size={20} />}
            {loading ? 'Analyzing...' : 'Submit for Correction'}
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col h-full overflow-y-auto">
        {!result && !error && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 text-center p-8">
                <PenTool size={48} className="mb-4 opacity-20" />
                <p>Your correction results and detailed feedback will appear here.</p>
            </div>
        )}

        {error && (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-3">
                <AlertCircle size={20} />
                {error}
            </div>
        )}

        {result && (
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <h3 className="font-bold text-slate-800">Feedback</h3>
                    <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                        result.score >= 80 ? 'bg-green-100 text-green-700' : 
                        result.score >= 60 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                    }`}>
                        Score: {result.score}/100
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase mb-2">Corrected Text</h4>
                    <div className="p-4 bg-green-50 border border-green-100 rounded-lg text-lg font-jp text-slate-800">
                        {result.correctedText}
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold text-slate-500 uppercase mb-2">Analysis</h4>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                        {result.explanation}
                    </p>
                </div>

                <div className="pt-4 flex items-center gap-2 text-sm text-green-600">
                    <CheckCircle size={16} />
                    <span>Correction complete. Keep practicing!</span>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};