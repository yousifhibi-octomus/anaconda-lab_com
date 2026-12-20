import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, GripVertical, Trash2, Eye, Settings, Type, Image as ImageIcon, Columns, LayoutDashboard, Box, Plus, FileText, Minus, ChevronUp, ChevronDown } from 'lucide-react';
import { useAdminEditor } from '../hooks/useAdminEditor';
import { MetadataEditor } from '../components/admin/MetadataEditor';
import { BlockEditor } from '../components/admin/BlockEditor';
import { CurriculumEditor } from '../components/admin/CurriculumEditor';

const AdminEditor: React.FC = () => {
  const { type, id } = useParams();
  const navigate = useNavigate();
  const editor = useAdminEditor(type, id);
  const [selectedBlockIdx, setSelectedBlockIdx] = useState<number | null>(null);
  const [activeRightTab, setActiveRightTab] = useState<'settings' | 'block' | 'order'>('settings');
  const [activeCenterTab, setActiveCenterTab] = useState<'blocks' | 'curriculum'>(type === 'courses' ? 'curriculum' : 'blocks');
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const featRef = useRef<HTMLInputElement>(null);

  // DnD state
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOver, setDragOver] = useState<number | null>(null);

  const onDrop = (to: number) => {
    if (dragIdx === null) return;
    const b = [...editor.blocks];
    const [removed] = b.splice(dragIdx, 1);
    b.splice(to, 0, removed);
    editor.setBlocks(b);
    setDragIdx(null); setDragOver(null);
  };

  const moveBlockUp = (idx: number) => {
    if (idx === 0) return;
    const newBlocks = [...editor.blocks];
    const temp = newBlocks[idx];
    newBlocks[idx] = newBlocks[idx - 1];
    newBlocks[idx - 1] = temp;
    editor.setBlocks(newBlocks);
    if (selectedBlockIdx === idx) setSelectedBlockIdx(idx - 1);
    else if (selectedBlockIdx === idx - 1) setSelectedBlockIdx(idx);
  };

  const moveBlockDown = (idx: number) => {
    if (idx === editor.blocks.length - 1) return;
    const newBlocks = [...editor.blocks];
    const temp = newBlocks[idx];
    newBlocks[idx] = newBlocks[idx + 1];
    newBlocks[idx + 1] = temp;
    editor.setBlocks(newBlocks);
    if (selectedBlockIdx === idx) setSelectedBlockIdx(idx + 1);
    else if (selectedBlockIdx === idx + 1) setSelectedBlockIdx(idx);
  };

  if (editor.loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#050505]">
      <div className="flex flex-col items-center gap-6">
        <div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[10px] font-bold uppercase tracking-[4px] text-white/20">Initializing Editor</p>
      </div>
    </div>
  );

  if (editor.error) return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#050505]">
      <div className="text-center space-y-8 p-12 bg-white/[0.02] border border-white/5 rounded-[40px] max-w-md mx-auto">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto text-red-500">
          <Trash2 size={32} />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-bold">Item Not Found</h2>
          <p className="text-white/40 text-sm font-light leading-relaxed">The {type?.slice(0,-1)} you are looking for (ID: {id}) doesn't exist or has been removed.</p>
        </div>
        <button onClick={() => navigate('/adminpage')} className="bg-white text-black px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-all">
          Back to Dashboard
        </button>
      </div>
    </div>
  );

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#050505] font-sans text-white">
      <header className="h-14 bg-[#0a0a0a] border-b border-white/5 flex items-center justify-between px-6 shrink-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/adminpage')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white transition-all"><ArrowLeft size={14} /> Back</button>
          <span className="text-[10px] font-bold uppercase tracking-[2px] text-accent">{type} / {type === 'about' ? 'Update Page' : (editor.isNew ? 'New' : 'Edit')}</span>
        </div>
        <div className="flex items-center gap-3">
          {!editor.isNew && <button onClick={() => window.open(type === 'about' ? '/about' : `/${type}/${id}`, '_blank')} className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all border border-white/10"><Eye size={14} /> Preview</button>}
          <button onClick={editor.save} className="bg-accent hover:bg-accent/80 text-white px-8 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shadow-lg shadow-accent/20">{type === 'about' ? 'Save Changes' : (editor.isNew ? 'Publish' : 'Update')}</button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#050505]">
          <div className="max-w-4xl mx-auto py-24 px-12">
            <div className="mb-20">
              <label className="text-[10px] text-white/40 uppercase font-bold tracking-[3px] mb-4 block">Title</label>
              <textarea value={editor.title} onChange={e => editor.setTitle(e.target.value)} disabled={type === 'about'} placeholder="Enter title..." className={`w-full bg-transparent border-none outline-none text-6xl font-display font-bold placeholder-white/5 resize-none leading-tight ${type === 'about' ? 'opacity-40' : ''}`} rows={1} />
            </div>

            <MetadataEditor type={type!} meta={editor.meta} setMeta={editor.setMeta} upload={editor.upload} featUpload={editor.featUpload} setFeatUpload={editor.setFeatUpload} featRef={featRef} />

            {type === 'courses' && (
              <div className="flex gap-8 border-b border-white/5 mb-16">
                <button 
                  onClick={() => setActiveCenterTab('curriculum')}
                  className={`pb-4 text-[10px] font-bold uppercase tracking-[3px] transition-all relative ${activeCenterTab === 'curriculum' ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
                >
                  Course Curriculum
                  {activeCenterTab === 'curriculum' && <div className="absolute bottom-0 left-0 w-full h-px bg-accent" />}
                </button>
                <button 
                  onClick={() => setActiveCenterTab('blocks')}
                  className={`pb-4 text-[10px] font-bold uppercase tracking-[3px] transition-all relative ${activeCenterTab === 'blocks' ? 'text-white' : 'text-white/30 hover:text-white/60'}`}
                >
                  Marketing Content
                  {activeCenterTab === 'blocks' && <div className="absolute bottom-0 left-0 w-full h-px bg-accent" />}
                </button>
              </div>
            )}

            {activeCenterTab === 'curriculum' && type === 'courses' ? (
              <CurriculumEditor curriculum={editor.curriculum} setCurriculum={editor.setCurriculum} />
            ) : (
              <div className="space-y-16 pb-40">
                {editor.blocks.map((block, idx) => (
                  <div key={block.id} draggable onDragStart={() => setDragIdx(idx)} onDragOver={(e) => { e.preventDefault(); setDragOver(idx); }} onDrop={() => onDrop(idx)} onClick={() => { setSelectedBlockIdx(idx); setActiveRightTab('block'); }} className={`group relative transition-all duration-500 ${dragOver === idx ? 'scale-[0.98] opacity-50' : ''}`}>
                    <div className="absolute -left-12 top-0 bottom-0 flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="p-2 bg-white/5 hover:bg-white/10 rounded-full cursor-grab active:cursor-grabbing border border-white/5"><GripVertical size={14} className="text-white/40" /></div>
                      <button onClick={() => editor.removeBlock(idx)} className="p-2 bg-red-500/10 hover:bg-red-500 rounded-full text-red-500 hover:text-white transition-all border border-red-500/20"><Trash2 size={14} /></button>
                    </div>
                    <div className={`flex-1 transition-all ${selectedBlockIdx === idx ? 'ring-1 ring-accent/30 rounded-2xl -m-4 p-4 bg-accent/[0.01]' : ''}`}>
                      <BlockEditor block={block} idx={idx} blocks={editor.blocks} setBlocks={editor.setBlocks} updateBlock={editor.updateBlock} upload={editor.upload} uploading={editor.uploading} setUploading={editor.setUploading} fileRefs={fileRefs} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="fixed bottom-12 right-80 left-0 pointer-events-none z-[100] flex justify-center">
              <div className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 rounded-full p-2 w-fit shadow-2xl backdrop-blur-2xl pointer-events-auto">
                <ToolBtn icon={<Type size={18}/>} onClick={() => editor.addBlock('text')} />
                <ToolBtn icon={<ImageIcon size={18}/>} onClick={() => editor.addBlock('image')} />
                <ToolBtn icon={<Columns size={18}/>} onClick={() => editor.addBlock('split')} />
                <ToolBtn icon={<LayoutDashboard size={18}/>} onClick={() => editor.addBlock('gallery')} />
                <ToolBtn icon={<Box size={18}/>} onClick={() => editor.addBlock('model')} />
                <ToolBtn icon={<FileText size={18}/>} onClick={() => editor.addBlock('quote')} />
                <ToolBtn icon={<Minus size={18}/>} onClick={() => editor.addBlock('separator')} />
              </div>
            </div>
          </div>
        </main>

        <aside className="w-80 bg-[#0a0a0a] border-l border-white/5 p-6 pt-24 overflow-y-auto hidden md:block shrink-0">
           <div className="flex bg-white/5 p-1 rounded-xl mb-10">
             <button onClick={() => setActiveRightTab('settings')} className={`flex-1 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg ${activeRightTab === 'settings' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}>Settings</button>
             <button onClick={() => setActiveRightTab('block')} className={`flex-1 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg ${activeRightTab === 'block' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}>Block</button>
             <button onClick={() => setActiveRightTab('order')} className={`flex-1 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg ${activeRightTab === 'order' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}>Order</button>
           </div>
           {activeRightTab === 'settings' ? (
             <div className="space-y-8">
               <SettingsField label="Priority" value={editor.meta.priority} onChange={(v: number) => editor.setMeta({...editor.meta, priority: v})} options={[{l:'Standard',v:0},{l:'Featured',v:1},{l:'Hero',v:2}]} />
             </div>
           ) : activeRightTab === 'order' ? (
             <div className="space-y-8">
               <div className="mb-4">
                 <h3 className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Block Order</h3>
                 <p className="text-[10px] text-white/40">Reorder the dynamic blocks.</p>
               </div>
               <div className="space-y-2">
                 {editor.blocks.map((b, idx) => (
                   <div key={b.id} className={`flex items-center justify-between p-3 rounded-lg border transition-all ${selectedBlockIdx === idx ? 'bg-accent/10 border-accent/30' : 'bg-white/5 border-white/5 hover:border-white/10 cursor-pointer'}`} onClick={() => setSelectedBlockIdx(idx)}>
                     <span className="text-xs truncate font-medium text-white/80 flex-1">{idx + 1}. {b.type.toUpperCase()}</span>
                     <div className="flex gap-1 shrink-0">
                       <button onClick={(e) => { e.stopPropagation(); moveBlockUp(idx); }} disabled={idx === 0} className="p-1 hover:bg-white/10 rounded disabled:opacity-20 transition-all">
                         <ChevronUp size={14} />
                       </button>
                       <button onClick={(e) => { e.stopPropagation(); moveBlockDown(idx); }} disabled={idx === editor.blocks.length - 1} className="p-1 hover:bg-white/10 rounded disabled:opacity-20 transition-all">
                         <ChevronDown size={14} />
                       </button>
                     </div>
                   </div>
                 ))}
                 {editor.blocks.length === 0 && <p className="text-[10px] text-white/20 italic text-center py-10">No blocks added yet.</p>}
               </div>
             </div>
           ) : (
             <div className="text-[10px] text-white/20 italic text-center py-20">Select a block to see options</div>
           )}
        </aside>
      </div>
    </div>
  );
};

const ToolBtn = ({ icon, onClick }: any) => <button onClick={onClick} className="p-3 hover:bg-white/5 rounded-full text-white/60 hover:text-accent transition-all">{icon}</button>;
const SettingsField = ({ label, value, onChange, options }: any) => (
  <div>
    <label className="text-[8px] uppercase tracking-widest text-white/40 mb-3 block">{label}</label>
    <select value={value || 0} onChange={e => onChange(parseInt(e.target.value))} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[10px] outline-none text-white appearance-none cursor-pointer">
      {options.map((o:any) => <option key={o.v} value={o.v}>{o.l}</option>)}
    </select>
  </div>
);

export default AdminEditor;
