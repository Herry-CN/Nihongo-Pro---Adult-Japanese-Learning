import React, { useState, useRef, useEffect } from 'react';
import { ALL_KANA, KanaChar } from '../services/mockData';
import { Volume2, Edit3, X, RefreshCw, Check, PlayCircle, Trophy } from 'lucide-react';
import { useToast } from '../context/ToastContext';

type Tab = 'chart' | 'practice';
type Script = 'hiragana' | 'katakana';
type Group = 'seion' | 'dakuon' | 'yoon';

export const Kana: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('chart');
  const [script, setScript] = useState<Script>('hiragana');
  const [group, setGroup] = useState<Group>('seion');
  const [selectedChar, setSelectedChar] = useState<KanaChar | null>(null);

  // Filter data
  const displayData = ALL_KANA.filter(k => k.type === script && k.group === group);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Kana Mastery</h2>
          <p className="text-slate-500">Master reading and writing through charts and practice.</p>
        </div>
        
        <div className="bg-white p-1 rounded-lg border border-slate-200 inline-flex">
          <button
            onClick={() => setActiveTab('chart')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'chart' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Study Chart
          </button>
          <button
            onClick={() => setActiveTab('practice')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'practice' ? 'bg-indigo-100 text-indigo-700' : 'text-slate-600 hover:text-slate-900'}`}
          >
            Quiz & Practice
          </button>
        </div>
      </div>

      {activeTab === 'chart' && (
        <KanaChart 
          script={script} 
          setScript={setScript} 
          group={group} 
          setGroup={setGroup} 
          data={displayData}
          onSelect={setSelectedChar}
        />
      )}

      {activeTab === 'practice' && (
        <KanaQuiz />
      )}

      {selectedChar && (
        <KanaDetailModal 
          char={selectedChar} 
          onClose={() => setSelectedChar(null)} 
        />
      )}
    </div>
  );
};

// --- Sub Components ---

const KanaChart: React.FC<{
  script: Script, 
  setScript: (s: Script) => void,
  group: Group,
  setGroup: (g: Group) => void,
  data: KanaChar[],
  onSelect: (c: KanaChar) => void
}> = ({ script, setScript, group, setGroup, data, onSelect }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex gap-2">
          <button onClick={() => setScript('hiragana')} className={`px-4 py-2 rounded-full text-sm font-bold border ${script === 'hiragana' ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>Hiragana</button>
          <button onClick={() => setScript('katakana')} className={`px-4 py-2 rounded-full text-sm font-bold border ${script === 'katakana' ? 'bg-pink-600 border-pink-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}>Katakana</button>
        </div>
        <div className="flex gap-2 text-sm font-medium text-slate-600 bg-slate-100 p-1 rounded-lg overflow-x-auto">
          <button onClick={() => setGroup('seion')} className={`px-3 py-1.5 rounded-md whitespace-nowrap ${group === 'seion' ? 'bg-white shadow-sm text-slate-900' : 'hover:text-slate-900'}`}>Basic (Seion)</button>
          <button onClick={() => setGroup('dakuon')} className={`px-3 py-1.5 rounded-md whitespace-nowrap ${group === 'dakuon' ? 'bg-white shadow-sm text-slate-900' : 'hover:text-slate-900'}`}>Voiced (Dakuon)</button>
          <button onClick={() => setGroup('yoon')} className={`px-3 py-1.5 rounded-md whitespace-nowrap ${group === 'yoon' ? 'bg-white shadow-sm text-slate-900' : 'hover:text-slate-900'}`}>Combo (Yoon)</button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3 md:gap-4">
        {data.map((item, index) => (
          <div
            key={`${item.char}-${index}`}
            onClick={() => item.char && onSelect(item)}
            className={`
              aspect-square rounded-xl border-2 transition-all duration-200 flex flex-col items-center justify-center relative group
              ${!item.char 
                ? 'border-transparent cursor-default' 
                : 'bg-white border-slate-100 cursor-pointer hover:border-indigo-400 hover:shadow-md hover:-translate-y-1'
              }
            `}
          >
            {item.char && (
              <>
                <span className={`font-bold text-slate-800 mb-1 font-jp ${item.char.length > 1 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'}`}>{item.char}</span>
                <span className="text-sm text-slate-400 font-medium group-hover:text-indigo-500">{item.romaji}</span>
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400">
                  <Volume2 size={16} />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const KanaQuiz: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const { showToast } = useToast();

  const generateQuiz = () => {
    // Filter out empty chars
    const validChars = ALL_KANA.filter(k => k.char !== '');
    const shuffled = [...validChars].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, 5);

    const quizQuestions = selected.map(q => {
      // Generate 3 random wrong answers
      const wrong = shuffled
        .filter(k => k.char !== q.char)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3)
        .map(k => k.romaji);
      
      const options = [...wrong, q.romaji].sort(() => 0.5 - Math.random());
      
      return {
        kana: q.char,
        answer: q.romaji,
        options
      };
    });

    setQuestions(quizQuestions);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setIsPlaying(true);
    showToast("Quiz started! Good luck!", "info");
  };

  const handleAnswer = (selected: string) => {
    if (selected === questions[currentQuestion].answer) {
      setScore(score + 1);
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
      if (score + (selected === questions[currentQuestion].answer ? 1 : 0) === questions.length) {
          showToast("Perfect Score!", "success");
      }
    }
  };

  if (!isPlaying) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
          <PlayCircle size={40} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Kana Quiz Challenge</h3>
          <p className="text-slate-500 mt-2">Test your knowledge with 5 random questions.</p>
        </div>
        <button 
          onClick={generateQuiz}
          className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Start Quiz
        </button>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="flex flex-col items-center justify-center h-96 bg-white rounded-xl border border-slate-200 shadow-sm p-8 text-center space-y-6 animate-fade-in">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
          <Trophy size={40} />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Quiz Completed!</h3>
          <p className="text-2xl font-bold text-indigo-600 mt-2">{score} / {questions.length}</p>
          <p className="text-slate-500 mt-1">
            {score === questions.length ? 'Perfect Score! Sugoi!' : 'Keep practicing!'}
          </p>
        </div>
        <button 
          onClick={generateQuiz}
          className="px-8 py-3 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl border border-slate-200 shadow-sm p-8">
      <div className="flex justify-between text-sm font-medium text-slate-400 mb-8">
        <span>Question {currentQuestion + 1} of {questions.length}</span>
        <span>Score: {score}</span>
      </div>
      
      <div className="text-center mb-8">
        <div className="text-8xl font-bold text-slate-800 font-jp mb-4">{q.kana}</div>
        <p className="text-slate-500">What is the romaji for this character?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {q.options.map((opt: string) => (
          <button
            key={opt}
            onClick={() => handleAnswer(opt)}
            className="py-4 rounded-xl border-2 border-slate-100 hover:border-indigo-500 hover:bg-indigo-50 font-bold text-lg text-slate-700 transition-all"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const KanaDetailModal: React.FC<{ char: KanaChar, onClose: () => void }> = ({ char, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      canvas.style.width = `${canvas.offsetWidth}px`;
      canvas.style.height = `${canvas.offsetHeight}px`;

      const context = canvas.getContext("2d");
      if (context) {
        context.scale(2, 2);
        context.lineCap = "round";
        context.strokeStyle = "black";
        context.lineWidth = 8;
        contextRef.current = context;
      }
    }
  }, []);

  const startDrawing = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    const { offsetX, offsetY } = getCoordinates(nativeEvent);
    if (contextRef.current) {
      contextRef.current.beginPath();
      contextRef.current.moveTo(offsetX, offsetY);
      setIsDrawing(true);
    }
  };

  const finishDrawing = () => {
    if (contextRef.current) {
      contextRef.current.closePath();
      setIsDrawing(false);
    }
  };

  const draw = ({ nativeEvent }: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !contextRef.current) return;
    const { offsetX, offsetY } = getCoordinates(nativeEvent);
    contextRef.current.lineTo(offsetX, offsetY);
    contextRef.current.stroke();
  };

  const getCoordinates = (nativeEvent: MouseEvent | TouchEvent | any) => {
    if (nativeEvent.touches && nativeEvent.touches.length > 0) {
        const rect = (nativeEvent.target as HTMLElement).getBoundingClientRect();
        return {
            offsetX: nativeEvent.touches[0].clientX - rect.left,
            offsetY: nativeEvent.touches[0].clientY - rect.top
        };
    }
    return { offsetX: nativeEvent.offsetX, offsetY: nativeEvent.offsetY };
  }

  const clearCanvas = () => {
    if (canvasRef.current && contextRef.current) {
      contextRef.current.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
  };

  // Prevent scrolling when drawing on touch devices
  useEffect(() => {
    const canvas = canvasRef.current;
    if(!canvas) return;
    const preventDefault = (e: TouchEvent) => e.preventDefault();
    canvas.addEventListener('touchstart', preventDefault, {passive: false});
    canvas.addEventListener('touchmove', preventDefault, {passive: false});
    return () => {
      canvas.removeEventListener('touchstart', preventDefault);
      canvas.removeEventListener('touchmove', preventDefault);
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-2xl max-w-2xl w-full flex flex-col md:flex-row overflow-hidden shadow-2xl">
        
        {/* Left Side: Info */}
        <div className="p-8 flex flex-col items-center justify-center bg-slate-50 border-r border-slate-100 md:w-1/2 relative">
          <button 
            onClick={onClose} 
            className="absolute top-4 left-4 p-2 bg-white rounded-full text-slate-400 hover:text-slate-800 shadow-sm md:hidden"
          >
            <X size={20} />
          </button>
          
          <div className="text-9xl font-bold text-slate-800 font-jp mb-2">{char.char}</div>
          <div className="text-3xl font-bold text-indigo-600 mb-6">{char.romaji}</div>
          
          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 shadow-sm rounded-full text-slate-700 font-bold hover:bg-slate-50 transition-colors">
            <Volume2 size={20} className="text-indigo-500" />
            Play Sound
          </button>

          <div className="mt-8 text-center text-sm text-slate-500">
            <p className="mb-1 font-semibold">Example Word:</p>
            <p className="text-lg text-slate-800">
              {char.type === 'hiragana' ? 'あした' : 'アパート'}
              <span className="text-slate-400 ml-2">
                ({char.type === 'hiragana' ? 'Ashita' : 'Apāto'})
              </span>
            </p>
          </div>
        </div>

        {/* Right Side: Drawing Canvas */}
        <div className="p-8 md:w-1/2 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 flex items-center gap-2">
              <Edit3 size={18} className="text-indigo-600" />
              Practice Writing
            </h3>
            <button onClick={onClose} className="hidden md:block text-slate-400 hover:text-slate-800">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 relative bg-white border-2 border-dashed border-slate-300 rounded-xl overflow-hidden cursor-crosshair touch-none">
            {/* Guide Text Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
              <span className="text-9xl font-jp">{char.char}</span>
            </div>
            
            <canvas
              ref={canvasRef}
              onMouseDown={startDrawing}
              onMouseUp={finishDrawing}
              onMouseLeave={finishDrawing}
              onMouseMove={draw}
              onTouchStart={startDrawing}
              onTouchEnd={finishDrawing}
              onTouchMove={draw}
              className="w-full h-full"
            />
          </div>

          <div className="mt-4 flex gap-3">
            <button 
              onClick={clearCanvas}
              className="flex-1 py-2 flex items-center justify-center gap-2 rounded-lg border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
            >
              <RefreshCw size={16} />
              Clear
            </button>
            <button 
              onClick={() => { clearCanvas(); showToast("Nice writing! Keep practicing.", "success"); }}
              className="flex-1 py-2 flex items-center justify-center gap-2 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              <Check size={16} />
              Check
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};