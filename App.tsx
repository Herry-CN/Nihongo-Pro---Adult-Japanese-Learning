import React, { Suspense } from 'react';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { useStore } from './store';
import { ToastProvider } from './context/ToastContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PageLoader, Loading } from './components/Loading';
import { NotFound } from './pages/NotFound';

// Lazy Load Pages for Performance
// We use the pattern .then(module => ({ default: module.NamedExport })) because pages are named exports
const Dashboard = React.lazy(() => import('./pages/Dashboard').then(module => ({ default: module.Dashboard })));
const Kana = React.lazy(() => import('./pages/Kana').then(module => ({ default: module.Kana })));
const Courses = React.lazy(() => import('./pages/Courses').then(module => ({ default: module.Courses })));
const Vocabulary = React.lazy(() => import('./pages/Vocabulary').then(module => ({ default: module.Vocabulary })));
const Grammar = React.lazy(() => import('./pages/Grammar').then(module => ({ default: module.Grammar })));
const Writing = React.lazy(() => import('./pages/Writing').then(module => ({ default: module.Writing })));
const Chat = React.lazy(() => import('./pages/Chat').then(module => ({ default: module.Chat })));
const Listening = React.lazy(() => import('./pages/Listening').then(module => ({ default: module.Listening })));
const Reading = React.lazy(() => import('./pages/Reading').then(module => ({ default: module.Reading })));
const Speaking = React.lazy(() => import('./pages/Speaking').then(module => ({ default: module.Speaking })));
const Exam = React.lazy(() => import('./pages/Exam').then(module => ({ default: module.Exam })));
const Settings = React.lazy(() => import('./pages/Settings').then(module => ({ default: module.Settings })));
const TestRunner = React.lazy(() => import('./pages/TestRunner').then(module => ({ default: module.TestRunner })));

// Protected Route Component
const RequireAuth = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useStore(state => state.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

const App = () => {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <HashRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={
              <RequireAuth>
                <Layout />
              </RequireAuth>
            }>
              {/* Wrap nested routes in Suspense to show loading spinner while chunks load */}
              <Route index element={
                <Suspense fallback={<Loading />}><Dashboard /></Suspense>
              } />
              <Route path="kana" element={
                <Suspense fallback={<Loading />}><Kana /></Suspense>
              } />
              <Route path="courses" element={
                <Suspense fallback={<Loading />}><Courses /></Suspense>
              } />
              <Route path="vocabulary" element={
                <Suspense fallback={<Loading />}><Vocabulary /></Suspense>
              } />
              <Route path="grammar" element={
                <Suspense fallback={<Loading />}><Grammar /></Suspense>
              } />
              <Route path="listening" element={
                <Suspense fallback={<Loading />}><Listening /></Suspense>
              } />
              <Route path="reading" element={
                <Suspense fallback={<Loading />}><Reading /></Suspense>
              } />
              <Route path="writing" element={
                <Suspense fallback={<Loading />}><Writing /></Suspense>
              } />
              <Route path="chat" element={
                <Suspense fallback={<Loading />}><Chat /></Suspense>
              } />
              <Route path="speaking" element={
                <Suspense fallback={<Loading />}><Speaking /></Suspense>
              } />
              <Route path="exam" element={
                <Suspense fallback={<Loading />}><Exam /></Suspense>
              } />
              <Route path="settings" element={
                <Suspense fallback={<Loading />}><Settings /></Suspense>
              } />
              <Route path="test" element={
                <Suspense fallback={<Loading />}><TestRunner /></Suspense>
              } />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </ToastProvider>
    </ErrorBoundary>
  );
};

export default App;