import React from 'react';
import { useStore } from '../store';
import { JLPTLevel } from '../types';
import { Save, User, Target, Bell } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export const Settings: React.FC = () => {
  const user = useStore(state => state.user);
  const updateUserProfile = useStore(state => state.updateUserProfile);
  const { showToast } = useToast();

  const levels: JLPTLevel[] = ['N5', 'N4', 'N3', 'N2', 'N1'];

  const handleSave = () => {
    // Simulate API call
    setTimeout(() => {
        showToast("Settings saved successfully!", "success");
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-500">Manage your profile and learning preferences.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <User size={20} className="text-indigo-600" />
            Public Profile
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Display Name</label>
              <input 
                type="text" 
                value={user.name}
                onChange={(e) => updateUserProfile({ name: e.target.value })}
                className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input 
                type="email" 
                value={user.email}
                disabled
                className="w-full p-2.5 rounded-lg border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Target size={20} className="text-indigo-600" />
            Learning Goals
          </h3>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Current JLPT Target</label>
            <div className="grid grid-cols-5 gap-4">
              {levels.map(level => (
                <button
                  key={level}
                  onClick={() => updateUserProfile({ level })}
                  className={`
                    py-3 rounded-lg text-sm font-bold transition-all border-2
                    ${user.level === level 
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700' 
                      : 'border-slate-200 hover:border-indigo-200 text-slate-600'}
                  `}
                >
                  {level}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-slate-500">Changing levels will adjust your recommended course content.</p>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Daily Study Goal (Minutes)</label>
            <div className="flex items-center gap-4">
              <input 
                type="range" 
                min="10" 
                max="120" 
                step="5"
                value={user.dailyGoalMinutes}
                onChange={(e) => updateUserProfile({ dailyGoalMinutes: parseInt(e.target.value) })}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="w-16 text-center font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                {user.dailyGoalMinutes}m
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden opacity-75">
        <div className="p-6 border-b border-slate-200 bg-slate-50">
           <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Bell size={20} className="text-indigo-600" />
            Notifications (Coming Soon)
          </h3>
        </div>
         <div className="p-6">
            <p className="text-slate-500 text-sm">Email reminders and push notifications will be available in the next update.</p>
         </div>
      </div>

      <div className="flex justify-end">
        <button 
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>
    </div>
  );
};