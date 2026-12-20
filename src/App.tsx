import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useParams } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatButton from './components/ChatButton';
import { Navigate } from 'react-router-dom';
import { authService } from './services/AuthService';
import { LightboxProvider } from './context/LightboxContext';

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Courses = lazy(() => import('./pages/Courses'));
const About = lazy(() => import('./pages/About'));
const AIAgent = lazy(() => import('./pages/AIAgent'));
const Contact = lazy(() => import('./pages/Contact'));
const Publications = lazy(() => import('./pages/Publications'));
const CourseDetail = lazy(() => import('./pages/CourseDetail'));
const CoursePlayer = lazy(() => import('./pages/CoursePlayer'));
const Enrollment = lazy(() => import('./pages/Enrollment'));
const PublicationDetail = lazy(() => import('./pages/PublicationDetail'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AdminEditor = lazy(() => import('./pages/AdminEditor'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));

// Protected Route Wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/adminpage/login" replace />;
  }
  return <>{children}</>;
};

// Loading component
const PageLoader = () => (
  <div className="h-screen w-screen flex items-center justify-center bg-black">
    <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
  </div>
);

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

import { dataService } from './services/DataService';

const AppContent = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/adminpage');
  const isLoginPage = location.pathname === '/adminpage/login';
  const [isLoaded, setIsLoaded] = React.useState(false);

  React.useEffect(() => {
    dataService.init().then(() => setIsLoaded(true));
  }, []);

  if (!isLoaded) return <PageLoader />;

  return (
    <div className="bg-background min-h-screen text-text-primary overflow-x-hidden font-main">
      {/* Noise Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-[9999] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      {!isAdmin && <Header />}
      {!isAdmin && <ChatButton />}
      <div className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/courses/player/:id" element={<CoursePlayer />} />
            <Route path="/enroll/:id" element={<Enrollment />} />
            <Route path="/about" element={<About />} />
            <Route path="/ai-agent" element={<AIAgent />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/publications/:id" element={<PublicationDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/adminpage/login" element={<AdminLogin />} />
            <Route path="/adminpage" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
            <Route path="/adminpage/editor/:type/:id" element={<ProtectedRoute><AdminEditorWrapper /></ProtectedRoute>} />
          </Routes>
        </Suspense>
      </div>
      {!isAdmin && <Footer />}
      </div>
  );
};

const AdminEditorWrapper = () => {
  const { type, id } = useParams();
  // Force remount when params change
  return <AdminEditor key={`${type}-${id}`} />;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <LightboxProvider>
        <AppContent />
      </LightboxProvider>
    </Router>
  );
};

export default App;
