import React from 'react';
import { FileText } from 'lucide-react';
import { CourseLesson } from '../../services/DataService';

export const DocumentLessonView = ({ lesson }: { lesson: CourseLesson }) => {
  return (
    <div className="max-w-4xl mx-auto py-20 px-8">
      <div className="space-y-16">
        {(lesson.blocks || []).map((block: any, idx: number) => (
          <div key={block.id || idx} className="animate-in fade-in slide-in-from-bottom-4 duration-700" style={{ animationDelay: `${idx * 100}ms` }}>
            {block.type === 'text' ? (
              <div className="prose prose-invert prose-lg max-w-none">
                <div className="text-white/80 leading-relaxed font-light whitespace-pre-wrap" dangerouslySetInnerHTML={{ __html: block.content }} />
              </div>
            ) : (
              <div className="rounded-[40px] overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                <img src={block.content} className="w-full h-auto object-cover" alt={lesson.title} />
              </div>
            )}
          </div>
        ))}
        
        {(!lesson.blocks || lesson.blocks.length === 0) && (
          <div className="text-center py-40 border border-dashed border-white/10 rounded-[40px] opacity-20">
             <FileText size={48} className="mx-auto mb-6" strokeWidth={1} />
             <p className="text-[10px] font-bold uppercase tracking-[4px]">Documentation coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentLessonView;
