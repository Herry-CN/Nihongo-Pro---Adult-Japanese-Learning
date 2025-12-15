import React from 'react';

export const Loading = () => {
  return (
    <div className="h-full min-h-[50vh] flex flex-col items-center justify-center text-slate-400">
      <div className="relative w-12 h-12 mb-4">
        <div className="absolute inset-0 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <p className="text-sm font-medium animate-pulse">Loading content...</p>
    </div>
  );
};

export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50">
     <Loading />
  </div>
);