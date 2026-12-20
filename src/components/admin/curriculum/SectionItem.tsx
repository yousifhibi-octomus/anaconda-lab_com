import React from 'react';
import { ChevronUp, ChevronDown, Trash2, Plus } from 'lucide-react';
import { CourseSection, CourseLesson } from '../../../services/DataService';
import { LessonItem } from './LessonItem';

interface SectionItemProps {
  section: CourseSection;
  index: number;
  updateSection: (sectionId: string, updates: Partial<CourseSection>) => void;
  moveSection: (index: number, direction: 'up' | 'down') => void;
  removeSection: (sectionId: string) => void;
  addLesson: (sectionId: string) => void;
  updateLesson: (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => void;
  removeLesson: (sectionId: string, lessonId: string) => void;
  moveLesson: (sectionId: string, index: number, direction: 'up' | 'down') => void;
  setEditingLesson: (data: { sectionId: string; lesson: CourseLesson }) => void;
}

export const SectionItem: React.FC<SectionItemProps> = ({
  section,
  index,
  updateSection,
  moveSection,
  removeSection,
  addLesson,
  updateLesson,
  removeLesson,
  moveLesson,
  setEditingLesson
}) => {
  return (
    <div className="p-8 bg-white/[0.02] border border-white/5 rounded-3xl relative group/section">
      {/* Section Header */}
      <div className="flex items-start justify-between mb-8">
        <div className="flex-1 max-w-xl">
          <span className="text-[9px] font-bold uppercase tracking-[3px] text-accent mb-2 block">Section {section.order}</span>
          <input 
            value={section.title}
            onChange={(e) => updateSection(section.id, { title: e.target.value })}
            placeholder="Section Title"
            className="w-full bg-transparent border-none outline-none text-2xl font-display font-bold placeholder-white/5"
          />
        </div>
        <div className="flex items-center gap-2 opacity-0 group-hover/section:opacity-100 transition-opacity">
          <button onClick={() => moveSection(index, 'up')} className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white"><ChevronUp size={16}/></button>
          <button onClick={() => moveSection(index, 'down')} className="p-2 hover:bg-white/5 rounded-lg text-white/40 hover:text-white"><ChevronDown size={16}/></button>
          <button onClick={() => removeSection(section.id)} className="p-2 hover:bg-red-500/10 rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-all ml-2"><Trash2 size={16}/></button>
        </div>
      </div>

      {/* Lessons List */}
      <div className="space-y-4 mb-8">
        {section.lessons.sort((a, b) => a.order - b.order).map((lesson, lIdx) => (
          <LessonItem
            key={lesson.id}
            sectionId={section.id}
            lesson={lesson}
            index={lIdx}
            updateLesson={updateLesson}
            removeLesson={removeLesson}
            moveLesson={moveLesson}
            setEditingLesson={setEditingLesson}
          />
        ))}
      </div>

      <button 
        onClick={() => addLesson(section.id)}
        className="w-full py-4 border border-dashed border-white/10 rounded-2xl text-[10px] font-bold uppercase tracking-[3px] text-white/30 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all flex items-center justify-center gap-2"
      >
        <Plus size={14} /> Add Lesson to Section {section.order}
      </button>
    </div>
  );
};
