import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Menu, X } from 'lucide-react';
import { useCoursePlayer } from '../hooks/useCoursePlayer';
import { Sidebar } from './course-player/Sidebar';
import { MainContent } from './course-player/MainContent';

const CoursePlayer: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const playerState = useCoursePlayer(id);

  if (!playerState.course) return null;

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col font-main">
      <header className="h-16 border-b border-white/10 bg-black flex items-center px-6 justify-between z-50">
        <div className="flex items-center gap-6">
          <Link to={`/courses/${id}`} className="text-white/60 hover:text-white transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div className="h-4 w-px bg-white/10 hidden md:block" />
          <h1 className="text-sm font-bold tracking-wider uppercase hidden md:block opacity-80 truncate max-w-md">
            {playerState.course.title}
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
           <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-accent">
              <CheckCircle size={12} />
              Your Progress: 0%
           </div>
           <button 
             onClick={() => playerState.setSidebarOpen(!playerState.sidebarOpen)}
             className="p-2 hover:bg-white/5 rounded-lg transition-all lg:hidden"
           >
             {playerState.sidebarOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <MainContent 
          course={playerState.course}
          activeLesson={playerState.activeLesson}
          activeTab={playerState.activeTab}
          setActiveTab={playerState.setActiveTab}
          sidebarOpen={playerState.sidebarOpen}
        />
        
        <Sidebar 
          curriculum={playerState.curriculum}
          sidebarOpen={playerState.sidebarOpen}
          setSidebarOpen={playerState.setSidebarOpen}
          toggleSection={playerState.toggleSection}
          expandedSections={playerState.expandedSections}
          activeLesson={playerState.activeLesson}
          setActiveLesson={playerState.setActiveLesson}
        />
      </div>
    </div>
  );
};

export default CoursePlayer;
