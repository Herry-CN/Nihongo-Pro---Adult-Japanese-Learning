import React, { useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  PenTool, 
  Languages, 
  MessageCircle, 
  GraduationCap, 
  Menu,
  X,
  LogOut,
  User,
  Settings,
  Headphones,
  FileText,
  ClipboardCheck,
  Mic,
  Terminal
} from 'lucide-react';
import { useStore } from '../store';

export const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useStore();

  const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/courses', label: 'Courses', icon: GraduationCap },
    { to: '/kana', label: 'Kana', icon: Languages },
    { to: '/vocabulary', label: 'Vocabulary', icon: BookOpen },
    { to: '/grammar', label: 'Grammar', icon: BookOpen },
    { to: '/listening', label: 'Listening', icon: Headphones },
    { to: '/speaking', label: 'Speaking', icon: Mic },
    { to: '/reading', label: 'Reading', icon: FileText },
    { to: '/writing', label: 'Writing', icon: PenTool },
    { to: '/exam', label: 'Mock Exam', icon: ClipboardCheck },
    { to: '/chat', label: 'AI Tutor', icon: MessageCircle },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPageTitle = () => {
    if (location.pathname === '/test') return 'System Diagnostics';
    const current = navItems.find(item => item.to === location.pathname);
    return current ? current.label : 'Nihongo Pro';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-slate-800 flex items-center justify-between lg:justify-center">
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Nihongo Pro
            </h1>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-md' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <item.icon size={20} className="mr-3" />
                {item.label}
              </NavLink>
            ))}
            
            {/* Dev Tools Link */}
             <NavLink
                to="/test"
                onClick={() => setIsSidebarOpen(false)}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors mt-4 border border-slate-700 border-dashed
                  ${isActive 
                    ? 'bg-slate-800 text-white' 
                    : 'text-slate-500 hover:bg-slate-800 hover:text-white'}
                `}
              >
                <Terminal size={20} className="mr-3" />
                Dev: Tests
              </NavLink>
          </div>

          <div className="p-4 border-t border-slate-800">
            <NavLink to="/settings" className="flex items-center space-x-3 mb-4 px-2 cursor-pointer hover:bg-slate-800 rounded-lg py-2 transition-colors">
              <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-400 truncate">Level: {user.level}</p>
              </div>
            </NavLink>
            <button 
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
            >
              <LogOut size={18} className="mr-2" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
        {/* Top Header (Mobile) */}
        <header className="bg-white border-b border-slate-200 lg:hidden flex items-center justify-between px-4 py-3">
          <div className="flex items-center">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-md"
            >
              <Menu size={24} />
            </button>
            <span className="ml-3 font-semibold text-slate-800">{getPageTitle()}</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
            <User size={18} />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};