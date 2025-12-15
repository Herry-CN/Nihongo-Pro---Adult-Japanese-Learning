import React from 'react';
import { Link } from 'react-router-dom';
import { Map, ArrowLeft } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="text-center">
        <div className="relative inline-block mb-6">
          <Map size={120} className="text-slate-200" />
          <div className="absolute -bottom-2 -right-2 bg-indigo-100 text-indigo-600 px-3 py-1 rounded-full text-xl font-bold">
            404
          </div>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Page Not Found</h1>
        <p className="text-slate-500 text-lg mb-8 max-w-md mx-auto">
          The path you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-colors shadow-lg hover:shadow-indigo-200"
        >
          <ArrowLeft size={20} />
          Return Dashboard
        </Link>
      </div>
    </div>
  );
};