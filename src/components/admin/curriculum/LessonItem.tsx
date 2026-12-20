import React from 'react';
import { GripVertical, Video, FileText, Clock, AlignLeft, ChevronUp, ChevronDown, Trash2 } from 'lucide-react';
import { CourseLesson } from '../../../services/DataService';

interface LessonItemProps {
  sectionId: string;
  lesson: CourseLesson;
  index: number;
  updateLesson: (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => void;
  removeLesson: (sectionId: string, lessonId: string) => void;
  moveLesson: (sectionId: string, index: number, direction: 'up' | 'down') => void;
  setEditingLesson: (data: { sectionId: string; lesson: CourseLesson }) => void;
}

export const LessonItem: React.FC<LessonItemProps> = ({
  sectionId,
  lesson,
  index,
  updateLesson,
  removeLesson,
  moveLesson,
  setEditingLesson
}) => {
  return (
    <div className="p-6 bg-white/5 border border-white/5 rounded-2xl group/lesson">
      <div className="flex items-start gap-6">
        <div className="p-3 bg-white/5 rounded-xl text-white/20">
          <GripVertical size={16} />
        </div>
        
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <input 
                value={lesson.title}
                onChange={(e) => updateLesson(sectionId, lesson.id, { title: e.target.value })}
                placeholder="Lesson Title"
                className="flex-1 bg-transparent border-b border-white/10 pb-2 text-sm font-bold placeholder-white/10 outline-none focus:border-accent transition-colors"
              />
              <div className="flex bg-black/40 p-1 rounded-lg border border-white/5">
                <button 
                  onClick={() => updateLesson(sectionId, lesson.id, { type: 'video' })}
                  className={`p-1.5 rounded-md transition-all ${lesson.type === 'video' || !lesson.type ? 'bg-accent text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                  title="Video Lesson"
                >
                  <Video size={14} />
                </button>
                <button 
                  onClick={() => updateLesson(sectionId, lesson.id, { type: 'document' })}
                  className={`p-1.5 rounded-md transition-all ${lesson.type === 'document' ? 'bg-accent text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                  title="Document Lesson"
                >
                  <FileText size={14} />
                </button>
              </div>
            </div>

            {lesson.type === 'video' || !lesson.type ? (
              <div className="flex items-center gap-4">
                <div className="flex-1 flex items-center gap-2 bg-black/40 px-3 py-2 rounded-lg border border-white/5">
                  <Video size={14} className="text-white/40" />
                  <input 
                    value={lesson.videoUrl || ''}
                    onChange={(e) => updateLesson(sectionId, lesson.id, { videoUrl: e.target.value })}
                    placeholder="Video URL (YouTube/Vimeo/Direct)"
                    className="w-full bg-transparent text-[10px] font-bold outline-none placeholder-white/20"
                  />
                </div>
                <div className="w-24 flex items-center gap-2 bg-black/40 px-3 py-2 rounded-lg border border-white/5">
                  <Clock size={14} className="text-white/40" />
                  <input 
                    value={lesson.duration || ''}
                    onChange={(e) => updateLesson(sectionId, lesson.id, { duration: e.target.value })}
                    placeholder="0:00"
                    className="w-full bg-transparent text-[10px] font-bold outline-none placeholder-white/20"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <button 
                  onClick={() => setEditingLesson({ sectionId, lesson })}
                  className="w-full flex items-center justify-center gap-3 bg-accent/5 border border-accent/20 text-accent py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all group/doc"
                >
                  <FileText size={14} className="group-hover/doc:scale-110 transition-transform" /> 
                  {lesson.blocks?.length ? `Edit Content (${lesson.blocks.length} Blocks)` : 'Create Document Content'}
                </button>
                <p className="text-[8px] text-white/20 uppercase tracking-widest text-center font-bold italic">Mix images and text for a technical read</p>
              </div>
            )}
          </div>
          
          <div className="relative">
            <div className="absolute left-0 top-0 h-full w-px bg-white/5 hidden md:block" />
            <div className="md:pl-6 flex flex-col h-full">
                <div className="space-y-4 flex-1">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-widest text-white/20">
                      <AlignLeft size={10} /> Lesson Overview
                    </label>
                    <textarea 
                      value={lesson.description || ''}
                      onChange={(e) => updateLesson(sectionId, lesson.id, { description: e.target.value })}
                      placeholder="Briefly describe the lesson content..."
                      className="w-full bg-black/20 rounded-xl p-3 text-xs text-white/80 leading-relaxed outline-none resize-none placeholder-white/20 min-h-[100px]"
                    />
                  </div>
               </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1 opacity-0 group-hover/lesson:opacity-100 transition-opacity">
           <button onClick={() => moveLesson(sectionId, index, 'up')} className="p-1.5 hover:bg-white/10 rounded-md text-white/20 hover:text-white"><ChevronUp size={14}/></button>
           <button onClick={() => moveLesson(sectionId, index, 'down')} className="p-1.5 hover:bg-white/10 rounded-md text-white/20 hover:text-white"><ChevronDown size={14}/></button>
           <button onClick={() => removeLesson(sectionId, lesson.id)} className="p-1.5 hover:bg-red-500/20 rounded-md text-red-500 mt-2"><Trash2 size={14}/></button>
        </div>
      </div>
    </div>
  );
};
