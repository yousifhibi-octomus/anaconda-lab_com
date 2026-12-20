import React from 'react';
import { FileText, X, Video, AlignLeft, Trash2, Upload, Plus } from 'lucide-react';
import { CourseLesson } from '../../../services/DataService';
import { RichTextEditor } from '../RichTextEditor';

interface DocumentEditorModalProps {
  editingLesson: { sectionId: string; lesson: CourseLesson };
  setEditingLesson: (data: { sectionId: string; lesson: CourseLesson } | null) => void;
  updateLesson: (sectionId: string, lessonId: string, updates: Partial<CourseLesson>) => void;
  blockFileRef: React.RefObject<HTMLInputElement>;
  uploadingBlock: string | null;
  setUploadingBlock: (id: string | null) => void;
}

export const DocumentEditorModal: React.FC<DocumentEditorModalProps> = ({
  editingLesson,
  setEditingLesson,
  updateLesson,
  blockFileRef,
  uploadingBlock,
  setUploadingBlock
}) => {
  const handleUpdateBlocks = (newBlocks: any[]) => {
    updateLesson(editingLesson.sectionId, editingLesson.lesson.id, { blocks: newBlocks });
    setEditingLesson({ ...editingLesson, lesson: { ...editingLesson.lesson, blocks: newBlocks } });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/95 animate-in fade-in duration-300">
      <div className="w-full max-w-5xl max-h-full bg-[#0a0a0a] border border-white/10 rounded-[40px] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-white/5 flex items-center justify-between shrink-0">
           <div className="flex items-center gap-6">
             <div className="p-4 bg-accent/10 rounded-2xl text-accent"><FileText size={24} /></div>
             <div>
                <h3 className="text-xl font-display font-bold">{editingLesson.lesson.title}</h3>
                <p className="text-[10px] text-white/40 uppercase tracking-[4px] font-bold mt-1">Lesson Content Editor</p>
             </div>
           </div>
           <button 
             onClick={() => setEditingLesson(null)}
             className="p-4 hover:bg-white/5 rounded-full text-white/20 hover:text-white transition-all"
           >
             <X size={24} />
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-12 space-y-12 no-scrollbar bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.02),transparent)]">
           {(editingLesson.lesson.blocks || []).map((block: any, bIdx: number) => (
             <div key={block.id} className="relative group/block bg-white/[0.01] border border-white/5 p-8 rounded-[32px] hover:border-white/10 transition-all">
                <div className="absolute -left-12 top-1/2 -translate-y-1/2 flex flex-col gap-2 opacity-0 group-hover/block:opacity-100 transition-all">
                   <button 
                     onClick={() => {
                       const newBlocks = [...(editingLesson.lesson.blocks || [])];
                       newBlocks[bIdx] = { ...block, type: block.type === 'text' ? 'image' : 'text', content: '' };
                       handleUpdateBlocks(newBlocks);
                     }}
                     className="p-3 bg-white/5 hover:bg-accent rounded-xl text-white transition-all shadow-xl"
                     title="Change type"
                   >
                     {block.type === 'text' ? <Video size={16} /> : <AlignLeft size={16} />}
                   </button>
                   <button 
                     onClick={() => {
                       const newBlocks = (editingLesson.lesson.blocks || []).filter((_: any, i: number) => i !== bIdx);
                       handleUpdateBlocks(newBlocks);
                     }}
                     className="p-3 bg-white/5 hover:bg-red-500 rounded-xl text-white transition-all shadow-xl"
                     title="Remove block"
                   >
                     <Trash2 size={16} />
                   </button>
                </div>

                {block.type === 'text' ? (
                  <div className="space-y-4">
                     <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-white/20">
                       <AlignLeft size={12} /> Text Block
                     </div>
                     <RichTextEditor 
                       value={block.content}
                       onChange={(val) => {
                         const newBlocks = [...(editingLesson.lesson.blocks || [])];
                         newBlocks[bIdx] = { ...block, content: val };
                         handleUpdateBlocks(newBlocks);
                       }}
                       placeholder="Enter technical content, markdown or HTML..."
                     />
                  </div>
                ) : (
                  <div className="space-y-6">
                     <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-white/20">
                       <Video size={12} /> Image Block
                     </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                         <div 
                           onClick={() => blockFileRef.current?.click()}
                           className="aspect-video bg-black/40 rounded-[24px] border border-white/10 flex items-center justify-center overflow-hidden cursor-pointer hover:bg-white/5 transition-all group/up"
                         >
                            {block.content ? (
                              <div className="relative w-full h-full">
                                <img src={block.content} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/up:opacity-100 flex items-center justify-center transition-all">
                                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Replace Image</span>
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-3 text-white/20 group-hover/up:text-white/60 transition-colors">
                                 {uploadingBlock === block.id ? (
                                   <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" />
                                 ) : (
                                   <>
                                     <Upload size={32} />
                                     <span className="text-[10px] font-bold uppercase tracking-widest">Upload Image</span>
                                   </>
                                 )}
                              </div>
                            )}
                         </div>
                         <input 
                           type="file" 
                           ref={blockFileRef} 
                           className="hidden" 
                           accept="image/*"
                           onChange={async (e) => {
                             const file = e.target.files?.[0];
                             if (file && editingLesson) {
                               setUploadingBlock(block.id);
                               const reader = new FileReader();
                               reader.onload = async (re) => {
                                 const base64 = re.target?.result as string;
                                 try {
                                   const response = await fetch('/api/upload', {
                                     method: 'POST',
                                     headers: { 'Content-Type': 'application/json' },
                                     body: JSON.stringify({ name: file.name, data: base64 })
                                   });
                                   const data = await response.json();
                                   if (data.url) {
                                     const newBlocks = [...(editingLesson.lesson.blocks || [])];
                                     newBlocks[bIdx] = { ...block, content: data.url };
                                     handleUpdateBlocks(newBlocks);
                                   }
                                 } catch (err) {
                                   console.error('Upload failed:', err);
                                 } finally {
                                   setUploadingBlock(null);
                                 }
                               };
                               reader.readAsDataURL(file);
                             }
                           }}
                         />
                         <div className="space-y-4">
                            <p className="text-[11px] text-white/40 leading-relaxed">Images are essential for technical architectural modules. Click above to upload or paste a URL below.</p>
                            <input 
                              value={block.content}
                              onChange={(e) => {
                                const newBlocks = [...(editingLesson.lesson.blocks || [])];
                                newBlocks[bIdx] = { ...block, content: e.target.value };
                                handleUpdateBlocks(newBlocks);
                              }}
                              placeholder="Or enter Image URL..."
                              className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-sm outline-none focus:border-accent transition-all"
                            />
                         </div>
                     </div>
                  </div>
                )}
             </div>
           ))}

           <button 
             onClick={() => {
               const newBlocks = [...(editingLesson.lesson.blocks || []), { id: Math.random().toString(36).substring(2, 11), type: 'text', content: '' }];
               handleUpdateBlocks(newBlocks);
             }}
             className="w-full py-10 border-2 border-dashed border-white/5 rounded-[32px] text-white/20 hover:text-white hover:border-white/20 hover:bg-white/[0.02] transition-all flex flex-col items-center gap-4 group"
           >
             <div className="p-4 bg-white/5 rounded-2xl group-hover:bg-accent group-hover:text-white transition-all"><Plus size={24} /></div>
             <span className="text-[10px] font-bold uppercase tracking-[4px]">Add New Content Block</span>
           </button>
        </div>

        <div className="p-8 border-t border-white/5 bg-black/40 flex justify-end shrink-0">
           <button 
             onClick={() => setEditingLesson(null)}
             className="bg-white text-black px-12 py-4 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all shadow-xl"
           >
             Done Editing
           </button>
        </div>
      </div>
    </div>
  );
};
