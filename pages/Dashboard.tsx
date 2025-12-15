import React from 'react';
import { useStore } from '../store';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  AreaChart,
  Area
} from 'recharts';
import { Flame, Clock, Trophy, Target, Mic, PenTool } from 'lucide-react';

const activityData = [
  { name: 'Mon', minutes: 20 },
  { name: 'Tue', minutes: 45 },
  { name: 'Wed', minutes: 30 },
  { name: 'Thu', minutes: 60 },
  { name: 'Fri', minutes: 15 },
  { name: 'Sat', minutes: 90 },
  { name: 'Sun', minutes: 12 },
];

// Mock data for skills radar
const skillsData = [
  { subject: 'Vocabulary', A: 80, fullMark: 100 },
  { subject: 'Grammar', A: 65, fullMark: 100 },
  { subject: 'Reading', A: 50, fullMark: 100 },
  { subject: 'Listening', A: 70, fullMark: 100 },
  { subject: 'Writing', A: 40, fullMark: 100 },
  { subject: 'Speaking', A: 55, fullMark: 100 },
];

export const Dashboard: React.FC = () => {
  const user = useStore(state => state.user);
  const writingScores = useStore(state => state.writingScores);
  const speakingScores = useStore(state => state.speakingScores);

  // Combine scores for the trend chart if they exist, otherwise use mock
  const trendData = writingScores.map((w, i) => ({
    name: w.date,
    writing: w.score,
    speaking: speakingScores[i] ? speakingScores[i].score : 0
  }));

  // Ensure we have some data to display even if empty initially
  const displayTrendData = trendData.length > 0 ? trendData : [
      { name: 'Mon', writing: 0, speaking: 0 },
      { name: 'Tue', writing: 0, speaking: 0 },
      { name: 'Wed', writing: 0, speaking: 0 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back, {user.name}!</h2>
          <p className="text-slate-500">Here is your enhanced learning overview.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
            <span className="text-sm font-medium text-slate-600">Current Level:</span>
            <span className="px-2 py-0.5 bg-indigo-100 text-indigo-700 text-sm font-bold rounded">{user.level}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
            <Flame size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Day Streak</p>
            <p className="text-2xl font-bold text-slate-900">{user.streak}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
            <Clock size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Today's Study</p>
            <p className="text-2xl font-bold text-slate-900">{user.todayStudyTime}m <span className="text-sm text-slate-400 font-normal">/ {user.dailyGoalMinutes}m</span></p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Total XP</p>
            <p className="text-2xl font-bold text-slate-900">{user.xp.toLocaleString()}</p>
          </div>
        </div>

         <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
            <Target size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Goal</p>
            <p className="text-2xl font-bold text-slate-900">JLPT N4</p>
          </div>
        </div>
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activity Bar Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
            <Clock size={20} className="text-indigo-600" /> Study Activity (Minutes)
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="minutes" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skills Radar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-2">Skills Breakdown</h3>
          <p className="text-xs text-slate-500 mb-4">Your proficiency across different areas.</p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={skillsData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="My Skills" dataKey="A" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance Trend Area Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <Target size={20} className="text-pink-600" /> 
                Speaking & Writing Performance
            </h3>
            <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-pink-500 rounded-full"></div>Speaking</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-cyan-500 rounded-full"></div>Writing</div>
            </div>
        </div>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={displayTrendData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorSpeaking" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ec4899" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorWriting" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Area type="monotone" dataKey="speaking" stroke="#ec4899" fillOpacity={1} fill="url(#colorSpeaking)" strokeWidth={2} />
                    <Area type="monotone" dataKey="writing" stroke="#06b6d4" fillOpacity={1} fill="url(#colorWriting)" strokeWidth={2} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};