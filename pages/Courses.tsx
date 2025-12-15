import React from 'react';
import { COURSES } from '../services/mockData';
import { CheckCircle2, Lock, PlayCircle, BookOpen, Clock } from 'lucide-react';
import { useStore } from '../store';

export const Courses: React.FC = () => {
  const user = useStore(state => state.user);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Your Learning Path</h2>
          <p className="text-slate-500">Structured lessons to take you from N5 to N1.</p>
        </div>
        <div className="mt-4 md:mt-0 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold">
          Target: {user.level}
        </div>
      </div>

      <div className="space-y-4">
        {COURSES.map((unit, index) => (
          <div 
            key={unit.id}
            className={`
              relative bg-white border rounded-xl p-6 transition-all duration-200
              ${unit.status === 'locked' ? 'border-slate-200 opacity-70' : 'border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md'}
            `}
          >
            <div className="flex items-start md:items-center gap-4">
              <div className={`
                w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                ${unit.status === 'completed' ? 'bg-green-100 text-green-600' : 
                  unit.status === 'available' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}
              `}>
                {unit.status === 'completed' ? <CheckCircle2 size={24} /> : 
                 unit.status === 'locked' ? <Lock size={24} /> : <PlayCircle size={24} />}
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:justify-between mb-1">
                  <h3 className="text-lg font-bold text-slate-900">{unit.title}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide w-fit mt-1 md:mt-0
                    ${unit.level === 'N5' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}
                  `}>
                    {unit.level}
                  </span>
                </div>
                <p className="text-slate-600 text-sm mb-3">{unit.description}</p>
                
                <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <BookOpen size={14} /> {unit.lessons} Lessons
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} /> ~45 mins
                  </span>
                </div>

                {/* Progress Bar */}
                {unit.status !== 'locked' && (
                  <div className="w-full bg-slate-100 rounded-full h-2 mt-4">
                    <div 
                      className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(unit.completed / unit.lessons) * 100}%` }}
                    ></div>
                  </div>
                )}
              </div>
              
              <div className="hidden md:block">
                 {unit.status === 'available' && (
                   <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg transition-colors">
                     Start
                   </button>
                 )}
                 {unit.status === 'completed' && (
                   <button className="px-6 py-2 border border-slate-300 text-slate-600 hover:bg-slate-50 text-sm font-semibold rounded-lg transition-colors">
                     Review
                   </button>
                 )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};