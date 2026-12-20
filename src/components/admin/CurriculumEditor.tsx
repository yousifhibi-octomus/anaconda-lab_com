import React from 'react';
import { Plus } from 'lucide-react';
import { CourseSection } from '../../services/DataService';
import { useCurriculumManager } from '../../hooks/useCurriculumManager';
import { SectionItem } from './curriculum/SectionItem';
import { DocumentEditorModal } from './curriculum/DocumentEditorModal';

interface CurriculumEditorProps {
  curriculum: CourseSection[];
  setCurriculum: (curriculum: CourseSection[]) => void;
}

export const CurriculumEditor: React.FC<CurriculumEditorProps> = ({ curriculum, setCurriculum }) => {
  const manager = useCurriculumManager({ curriculum, setCurriculum });

  return (
    <div className="space-y-12">
      <div className="flex items-center justify-between mb-8">
        <div>
           <h3 className="text-xl font-display font-bold">Course Curriculum</h3>
           <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-2">Manage sections and video lessons</p>
        </div>
        <button 
          onClick={manager.addSection}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border border-white/10"
        >
          <Plus size={14} /> Add Section
        </button>
      </div>

      <div className="space-y-8">
        {curriculum.sort((a, b) => a.order - b.order).map((section, sIdx) => (
          <SectionItem
            key={section.id}
            section={section}
            index={sIdx}
            updateSection={manager.updateSection}
            moveSection={manager.moveSection}
            removeSection={manager.removeSection}
            addLesson={manager.addLesson}
            updateLesson={manager.updateLesson}
            removeLesson={manager.removeLesson}
            moveLesson={manager.moveLesson}
            setEditingLesson={manager.setEditingLesson}
          />
        ))}

        {curriculum.length === 0 && (
          <div className="py-20 text-center border border-dashed border-white/10 rounded-3xl opacity-20">
            <p className="text-[10px] font-bold uppercase tracking-[4px]">No sections defined for this course</p>
          </div>
        )}
      </div>

      {/* Document Lesson Editor Modal */}
      {manager.editingLesson && (
        <DocumentEditorModal
          editingLesson={manager.editingLesson}
          setEditingLesson={manager.setEditingLesson}
          updateLesson={manager.updateLesson}
          blockFileRef={manager.blockFileRef}
          uploadingBlock={manager.uploadingBlock}
          setUploadingBlock={manager.setUploadingBlock}
        />
      )}
    </div>
  );
};
