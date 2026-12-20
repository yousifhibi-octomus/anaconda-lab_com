import React from 'react';
import { Play, Clock, Info, FileText, Download } from 'lucide-react';
import { Course, CourseLesson } from '../../services/DataService';
import VideoPlayer from '../../components/VideoPlayer';

interface MainContentProps {
  course: Course;
  activeLesson: CourseLesson | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  sidebarOpen: boolean;
}

import { DocumentLessonView } from './DocumentLessonView';

export const MainContent: React.FC<MainContentProps> = ({
  course,
  activeLesson,
  activeTab,
  setActiveTab,
  sidebarOpen
}) => {
  return (
    <main className={`flex-1 overflow-y-auto transition-all duration-500 ${sidebarOpen ? 'lg:mr-0' : ''}`}>
      <div className="w-full bg-black relative group shadow-2xl shadow-black/50">
        {activeLesson ? (
          activeLesson.type === 'video' || !activeLesson.type ? (
            <div className="aspect-video w-full bg-black">
              <VideoPlayer 
                src={activeLesson.videoUrl || ''} 
                poster={course.image}
                title={activeLesson.title}
              />
            </div>
          ) : (
            <div className="w-full min-h-[50vh] bg-[#080808] border-b border-white/10">
               <DocumentLessonView lesson={activeLesson} />
            </div>
          )
        ) : (
          <div className="aspect-video w-full flex flex-col items-center justify-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Play size={32} className="text-accent" />
            </div>
            <p className="text-white/40 uppercase tracking-[4px] text-[10px] font-bold">Select a lesson to begin</p>
          </div>
        )}
      </div>

      <div className="p-8 md:p-12 max-w-5xl mx-auto">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-4">
            <span className="px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-[9px] font-bold uppercase tracking-widest rounded">Lesson {activeLesson?.order || 0}</span>
            <div className="flex items-center gap-2 text-white/30 text-[10px] font-bold uppercase tracking-widest">
              <Clock size={12} />
              {activeLesson?.duration || '0:00'}
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">{activeLesson?.title || 'Course Overview'}</h2>
        </div>

        <div className="flex gap-8 border-b border-white/5 mb-10 overflow-x-auto no-scrollbar">
          {['overview', 'q&a', 'notes', 'resources'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-[11px] font-bold uppercase tracking-[3px] transition-all relative ${
                activeTab === tab ? 'text-white' : 'text-white/30 hover:text-white/60'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-accent animate-in fade-in slide-in-from-bottom-1" />
              )}
            </button>
          ))}
        </div>

        <div className="animate-in fade-in duration-500">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="prose prose-invert max-w-none">
                <p className="text-lg text-white/60 leading-relaxed font-light italic border-l-2 border-accent/30 pl-6">
                  {activeLesson?.description || course.desc || 'Master the foundations of the ANACONDA methodology through this guided technical module.'}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest mb-4">
                    <Info size={16} className="text-accent" /> Key Concepts
                  </h4>
                  <ul className="space-y-3 text-sm text-white/50 font-light">
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full" /> Computational Thinking</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full" /> Data Structures</li>
                    <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-accent rounded-full" /> Geometric Logic</li>
                  </ul>
                </div>
                <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                  <h4 className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest mb-4">
                    <FileText size={16} className="text-accent" /> Reference Material
                  </h4>
                  <p className="text-sm text-white/50 font-light leading-relaxed">
                    Master the foundations of the ANACONDA methodology through this guided technical module.
                  </p>
                </div>
              </div>
            </div>
          )}
          {activeTab === 'notes' && (
            <div className="prose prose-invert max-w-none">
              {(activeLesson?.notes || course.notes) ? (
                <div className="text-white/60 leading-relaxed font-light whitespace-pre-wrap">
                  {activeLesson?.notes || course.notes}
                </div>
              ) : (
                <div className="text-center py-20 opacity-20 uppercase tracking-widest text-[10px] font-bold border border-dashed border-white/10 rounded-2xl">
                  No technical notes available
                </div>
              )}
            </div>
          )}
          {activeTab === 'resources' && (
            <div className="space-y-10">
              {activeLesson?.resources && activeLesson.resources.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/20">Lesson Resources</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeLesson.resources.map((res: any, i: number) => (
                      <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:border-accent/30 hover:bg-accent/[0.02] transition-all rounded-xl group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-accent/10 rounded-lg text-accent group-hover:scale-110 transition-transform"><Download size={20} /></div>
                          <div>
                            <p className="text-sm font-bold">{res.name}</p>
                            <p className="text-[10px] text-white/30 uppercase font-bold mt-1">{res.size || 'FILE'}</p>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {course.resources && course.resources.length > 0 && (
                <div className="space-y-4">
                  <h4 className="text-[9px] font-bold uppercase tracking-widest text-white/20">General Course Material</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.resources.map((res: any, i: number) => (
                      <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-4 bg-white/5 border border-white/10 hover:border-accent/30 hover:bg-accent/[0.02] transition-all rounded-xl group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-white/10 rounded-lg text-white/60 group-hover:scale-110 transition-transform"><Download size={20} /></div>
                          <div>
                            <p className="text-sm font-bold">{res.name}</p>
                            <p className="text-[10px] text-white/30 uppercase font-bold mt-1">COURSE RESOURCE</p>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              {!((activeLesson?.resources && activeLesson.resources.length > 0) || (course.resources && course.resources.length > 0)) && (
                <div className="text-center py-20 opacity-20 uppercase tracking-widest text-[10px] font-bold border border-dashed border-white/10 rounded-2xl">
                  No resources available
                </div>
              )}
            </div>
          )}
          {activeTab === 'q&a' && (
            <div className="prose prose-invert max-w-none">
              {(activeLesson?.qa || course.qa) ? (
                <div className="text-white/60 leading-relaxed font-light whitespace-pre-wrap">
                  {activeLesson?.qa || course.qa}
                </div>
              ) : (
                <div className="text-center py-20 opacity-20 uppercase tracking-widest text-[10px] font-bold border border-dashed border-white/10 rounded-2xl">
                  General course Q&A coming soon
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};
