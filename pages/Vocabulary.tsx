import React, { useState } from 'react';
import { VOCABULARY_SAMPLE } from '../services/mockData';
import { RotateCw, Check, X, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../context/ToastContext';

export const Vocabulary: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const { showToast } = useToast();

  const currentCard = VOCABULARY_SAMPLE[currentIndex];

  const handleNext = (result: 'know' | 'dont-know') => {
    setDirection(result === 'know' ? 1 : -1);
    setIsFlipped(false);
    
    // Simulate API call to save progress
    setTimeout(() => {
        if (currentIndex < VOCABULARY_SAMPLE.length - 1) {
            setCurrentIndex(prev => prev + 1);
            setDirection(0);
        } else {
            showToast("Set completed! Great job.", "success");
            setCurrentIndex(0);
        }
    }, 300);
  };

  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0,
      rotate: dir > 0 ? 45 : -45
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      rotate: 0,
      transition: { duration: 0.3 }
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0,
      rotate: dir < 0 ? 45 : -45,
      transition: { duration: 0.3 }
    })
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 flex flex-col items-center justify-center min-h-[600px]">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-slate-900">Vocabulary Practice</h2>
        <p className="text-slate-500">Card {currentIndex + 1} of {VOCABULARY_SAMPLE.length}</p>
      </div>

      <div className="relative w-full h-96 perspective-1000">
        <AnimatePresence custom={direction} mode="wait">
            <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full h-full absolute cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
                style={{ transformStyle: 'preserve-3d' }}
            >
               <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
                    {/* Front */}
                    <div className="absolute inset-0 backface-hidden bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col items-center justify-center p-8">
                        <span className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-4">Front</span>
                        <h3 className="text-6xl font-bold text-slate-800 mb-2 font-jp">{currentCard.word}</h3>
                        <p className="text-2xl text-slate-500 font-jp">{currentCard.kana}</p>
                        <div className="absolute bottom-6 right-6 text-slate-400">
                             <RotateCw size={20} />
                        </div>
                    </div>

                    {/* Back */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-900 rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 text-white">
                        <span className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-4">Meaning</span>
                        <h3 className="text-4xl font-bold mb-6">{currentCard.meaning}</h3>
                        
                        <div className="text-center space-y-2 opacity-90">
                            <p className="text-lg font-jp">{currentCard.exampleSentence}</p>
                            <p className="text-sm text-slate-400 italic">{currentCard.exampleTranslation}</p>
                        </div>

                         <button className="mt-8 p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-colors">
                            <Volume2 size={24} />
                        </button>
                    </div>
               </div>
            </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-4 w-full max-w-sm mt-8">
        <button 
            onClick={() => handleNext('dont-know')}
            className="flex-1 py-4 rounded-xl border-2 border-red-100 bg-red-50 text-red-600 hover:bg-red-100 hover:border-red-200 font-bold flex items-center justify-center gap-2 transition-all"
        >
            <X size={20} />
            Hard
        </button>
        <button 
            onClick={() => handleNext('know')}
            className="flex-1 py-4 rounded-xl border-2 border-green-100 bg-green-50 text-green-600 hover:bg-green-100 hover:border-green-200 font-bold flex items-center justify-center gap-2 transition-all"
        >
            <Check size={20} />
            Easy
        </button>
      </div>
    </div>
  );
};