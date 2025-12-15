import React, { useState, useEffect, useRef } from 'react';
import { SPEAKING_LESSONS } from '../services/mockData';
import { evaluateSpeakingScore } from '../services/logic';
import { Mic, Volume2, RotateCw, Check, AlertCircle, Play, ChevronRight } from 'lucide-react';
import { useStore } from '../store';
import { useToast } from '../context/ToastContext';

// Extend Window interface for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const Speaking: React.FC = () => {
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [feedback, setFeedback] = useState<{ score: number, message: string } | null>(null);
  const [permissionError, setPermissionError] = useState(false);
  
  const addSpeakingScore = useStore(state => state.addSpeakingScore);
  const addXP = useStore(state => state.addXP);
  const { showToast } = useToast();

  const activeLesson = SPEAKING_LESSONS.find(l => l.id === activeLessonId);
  const currentSentence = activeLesson?.sentences[currentSentenceIndex];

  // Speech Recognition Setup
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = 'ja-JP';
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        const current = event.resultIndex;
        const transcript = event.results[current][0].transcript;
        setTranscript(transcript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        if (transcript) {
            handleEvaluation(transcript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
        if (event.error === 'not-allowed') {
            setPermissionError(true);
        }
      };
    } else {
       console.warn("Speech Recognition API not supported in this browser.");
    }
  }, [currentSentence]); 

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript('');
      setFeedback(null);
      setPermissionError(false);
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error("Failed to start recognition", e);
      }
    }
  };

  const playAudio = (text: string) => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
  };

  const handleEvaluation = (spoken: string) => {
    if (!currentSentence) return;
    
    const result = evaluateSpeakingScore(currentSentence.japanese, spoken);
    
    setFeedback(result);
    addSpeakingScore(result.score);
    if(result.score > 60) addXP(10);
  };

  const nextSentence = () => {
    if (!activeLesson) return;
    setTranscript('');
    setFeedback(null);
    if (currentSentenceIndex < activeLesson.sentences.length - 1) {
        setCurrentSentenceIndex(prev => prev + 1);
    } else {
        showToast("Lesson Completed!", "success");
        setActiveLessonId(null);
        setCurrentSentenceIndex(0);
    }
  };

  if (!activeLesson) {
    return (
      <div className="space-y-6 max-w-5xl mx-auto">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Mic className="text-indigo-600" />
            Speaking Practice
          </h2>
          <p className="text-slate-500">Improve your pronunciation with shadowing exercises.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SPEAKING_LESSONS.map(lesson => (
                <div 
                    key={lesson.id}
                    onClick={() => setActiveLessonId(lesson.id)}
                    className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-400 cursor-pointer transition-all hover:shadow-md group"
                >
                    <div className="flex justify-between items-start mb-2">
                         <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded">{lesson.level}</span>
                         <Play size={20} className="text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{lesson.title}</h3>
                    <p className="text-slate-500 text-sm">{lesson.sentences.length} Sentences</p>
                </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[600px] space-y-8 animate-fade-in">
        <div className="w-full flex justify-between items-center text-sm text-slate-400 font-medium">
            <button onClick={() => setActiveLessonId(null)} className="hover:text-slate-800">
                &larr; Exit Lesson
            </button>
            <span>{currentSentenceIndex + 1} / {activeLesson.sentences.length}</span>
        </div>

        {currentSentence && (
            <div className="w-full bg-white p-8 rounded-2xl border border-slate-200 shadow-lg text-center space-y-6">
                 <div>
                    <h2 className="text-4xl font-bold text-slate-900 font-jp mb-2">{currentSentence.japanese}</h2>
                    <p className="text-slate-500 text-lg">{currentSentence.romaji}</p>
                    <p className="text-slate-400 text-sm mt-1">{currentSentence.english}</p>
                 </div>

                 <button 
                    onClick={() => playAudio(currentSentence.japanese)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 font-bold hover:bg-indigo-100 transition-colors"
                 >
                    <Volume2 size={18} /> Listen
                 </button>

                 <div className="py-8 border-t border-slate-100 min-h-[160px] flex flex-col items-center justify-center">
                    {!transcript && !isListening && (
                        <p className="text-slate-400 italic">Press the mic and read the sentence above.</p>
                    )}
                    {isListening && (
                        <div className="flex items-center gap-2 text-indigo-500 animate-pulse">
                            <div className="w-2 h-2 bg-indigo-500 rounded-full" />
                            <p>Listening...</p>
                        </div>
                    )}
                    {transcript && (
                        <p className="text-xl font-jp text-slate-700 font-medium">
                            "{transcript}"
                        </p>
                    )}
                    
                    {permissionError && (
                        <div className="text-red-500 text-sm mt-2 flex items-center gap-1">
                            <AlertCircle size={14} />
                            Microphone access denied. Please enable permissions.
                        </div>
                    )}
                 </div>

                 <div className="flex justify-center">
                     <button
                        onClick={toggleListening}
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-red-500 shadow-red-200' : 'bg-indigo-600 shadow-indigo-200'} text-white shadow-xl hover:scale-105`}
                     >
                        <Mic size={32} />
                     </button>
                 </div>
            </div>
        )}

        {feedback && (
            <div className={`w-full p-4 rounded-xl border ${feedback.score > 60 ? 'bg-green-50 border-green-200 text-green-800' : 'bg-orange-50 border-orange-200 text-orange-800'} flex items-center justify-between animate-fade-in`}>
                <div>
                    <p className="font-bold text-lg">Score: {feedback.score}%</p>
                    <p className="text-sm opacity-90">{feedback.message}</p>
                </div>
                {feedback.score > 60 && (
                    <button 
                        onClick={nextSentence}
                        className="px-4 py-2 bg-white rounded-lg shadow-sm font-bold text-sm flex items-center gap-1 hover:bg-slate-50 transition-colors"
                    >
                        Next <ChevronRight size={16} />
                    </button>
                )}
                {feedback.score <= 60 && (
                     <button 
                        onClick={() => { setTranscript(''); setFeedback(null); }}
                        className="px-4 py-2 bg-white rounded-lg shadow-sm font-bold text-sm flex items-center gap-1 hover:bg-slate-50 transition-colors"
                     >
                        <RotateCw size={16} /> Retry
                     </button>
                )}
            </div>
        )}
    </div>
  );
};