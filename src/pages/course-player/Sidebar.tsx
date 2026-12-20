import React from 'react';
import { X, ChevronUp, ChevronDown, Play, FileText, Clock } from 'lucide-react';
import { CourseSection, CourseLesson } from '../../services/DataService';

interface SidebarProps {
  curriculum: CourseSection[];
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  toggleSection: (id: string) => void;
  expandedSections: Set<string>;
  activeLesson: CourseLesson | null;
  setActiveLesson: (l: CourseLesson) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  curriculum,
  sidebarOpen,
  setSidebarOpen,
  toggleSection,
  expandedSections,
  activeLesson,
  setActiveLesson
}) => {
  return (
    <aside className={`w-[400px] bg-black border-l border-white/10 flex flex-col fixed inset-y-0 right-0 z-40 transform transition-transform duration-500 lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0a0a0a]">
        <h3 className="font-display font-bold text-lg">Course Content</h3>
        <button 
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden p-2 hover:bg-white/5 rounded-lg"
        >
          <X size={18} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {curriculum.sort((a, b) => a.order - b.order).map((section) => (
          <div key={section.id} className="border-b border-white/5">
            <button 
              onClick={() => toggleSection(section.id)}
              className="w-full p-6 flex items-start justify-between text-left hover:bg-white/[0.02] transition-all group"
            >
              <div className="space-y-1">
                <span className="text-[9px] font-bold uppercase tracking-[3px] text-accent opacity-60">Section {section.order}</span>
                <h4 className="text-sm font-bold group-hover:text-white transition-colors">{section.title}</h4>
              </div>
              {expandedSections.has(section.id) ? <ChevronUp size={18} className="text-white/20" /> : <ChevronDown size={18} className="text-white/20" />}
            </button>
            
            {expandedSections.has(section.id) && (
              <div className="bg-white/[0.01] animate-in slide-in-from-top-2 duration-300">
                {section.lessons.sort((a: any, b: any) => a.order - b.order).map((lesson: any) => (
                  <button
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson)}
                    className={`w-full px-8 py-4 flex items-center gap-4 transition-all group border-l-2 ${
                      activeLesson?.id === lesson.id 
                      ? 'bg-accent/5 border-accent text-white' 
                      : 'border-transparent text-white/40 hover:text-white/70 hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className={`p-2 rounded-lg transition-all ${
                      activeLesson?.id === lesson.id ? 'bg-accent text-black' : 'bg-white/5 text-white/30 group-hover:text-white/60'
                    }`}>
                      {lesson.type === 'document' ? (
                        <FileText size={12} />
                      ) : (
                        <Play size={12} fill={activeLesson?.id === lesson.id ? "currentColor" : "none"} />
                      )}
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-[11px] font-bold leading-tight mb-1">{lesson.title}</p>
                      <div className="flex items-center gap-2 text-[9px] uppercase tracking-widest opacity-40 font-bold">
                        <Clock size={10} />
                        {lesson.duration}
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full border border-white/10 flex items-center justify-center">
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {curriculum.length === 0 && (
          <div className="p-10 text-center opacity-20 flex flex-col items-center gap-4">
            <Play size={40} strokeWidth={1} />
            <p className="text-[10px] font-bold uppercase tracking-widest">No curriculum data available</p>
          </div>
        )}
      </div>
    </aside>
  );
};
