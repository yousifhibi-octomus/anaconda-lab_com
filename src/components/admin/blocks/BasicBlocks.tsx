import { RichTextEditor } from '../RichTextEditor';

export const TextEditorBlock = ({ content, onChange }: { id: string, content: string, onChange: (val: string) => void }) => (
  <div className="text-editor-wrapper group/editor">
    <RichTextEditor 
      value={content} 
      onChange={onChange}
      placeholder="Start writing technical documentation..."
    />
  </div>
);

export const VideoBlock = ({ block, idx, updateBlock }: any) => (
  <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10 flex flex-col items-center justify-center p-10">
    <input type="text" placeholder="Paste YouTube Link..." value={block.content} onChange={e => updateBlock(idx, e.target.value)} className="w-full bg-transparent border-b border-white/10 text-center py-4 text-xl outline-none placeholder-white/5" />
  </div>
);

export const QuoteBlock = ({ block, idx, blocks, setBlocks, updateBlock }: any) => (
  <div className="py-20 border-y border-white/5 text-center px-10">
    <textarea placeholder="The quote goes here..." value={block.content} onChange={e => updateBlock(idx, e.target.value)} className="w-full bg-transparent border-none outline-none italic text-4xl text-white/80 text-center resize-none placeholder-white/5" rows={2} />
    <div className="mt-8 flex items-center justify-center gap-4">
      <div className="w-8 h-px bg-accent/30" />
      <input type="text" placeholder="Author" value={block.author || ''} onChange={e => { const b = [...blocks]; b[idx].author = e.target.value; setBlocks(b); }} className="bg-transparent border-none outline-none text-[10px] text-accent font-bold uppercase tracking-[4px] text-center" />
    </div>
  </div>
);

export const SeparatorBlock = ({ block, idx, blocks, setBlocks }: any) => (
  <div className="py-10 group/sep relative flex flex-col items-center gap-4">
    <div className={`h-px bg-white/10 transition-all duration-500 ${block.size === 'small' ? 'w-[30%]' : block.size === 'long' ? 'w-full' : 'w-[60%]'}`} />
    <div className="flex gap-2 opacity-0 group-hover/sep:opacity-100 transition-opacity">
      {['small', 'medium', 'long'].map(s => (
        <button key={s} onClick={() => { const b = [...blocks]; b[idx].size = s as any; setBlocks(b); }} className={`text-[8px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border transition-all ${(block.size || 'medium') === s ? 'bg-accent border-accent text-white' : 'bg-white/5 border-white/10 text-white/60 hover:text-white'}`}>{s}</button>
      ))}
    </div>
  </div>
);
