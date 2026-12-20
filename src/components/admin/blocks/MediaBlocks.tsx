import { Image as ImageIcon, Box, Columns, Plus } from 'lucide-react';
import { TextEditorBlock } from './BasicBlocks';

export const ImageBlock = ({ block, idx, blocks, setBlocks, upload, uploading, setUploading, fileRefs }: any) => (
  <div className="space-y-4">
    <div className="relative group/img rounded-xl overflow-hidden border border-white/10 aspect-video">
      <input type="file" accept="image/*" ref={el => fileRefs.current[block.id] = el} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, (url: string) => { const b = [...blocks]; b[idx].content = url; setBlocks(b); }, (v: boolean) => setUploading(v ? block.id : null)); }} />
      {block.content ? (
        <div className="relative h-full">
          <img src={block.content} className="w-full h-full object-cover" alt="" />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/img:opacity-100 flex items-center justify-center transition-all"><button onClick={() => fileRefs.current[block.id]?.click()} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-6 py-3 rounded-full">Replace Image</button></div>
        </div>
      ) : (
        <div onClick={() => fileRefs.current[block.id]?.click()} className="w-full h-full bg-white/[0.02] border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-4 text-white/40 cursor-pointer">
          {uploading === block.id ? <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" /> : <><ImageIcon size={32} /><span className="text-[10px] font-bold uppercase tracking-widest">Upload Image</span></>}
        </div>
      )}
    </div>
    <div className="flex items-center gap-6">
      <div className="flex-1">
        <label className="text-[8px] uppercase tracking-widest text-white/40 mb-2 block">Width (px)</label>
        <input type="number" placeholder="1000" value={block.width || ''} onChange={e => { const b = [...blocks]; b[idx].width = parseInt(e.target.value); setBlocks(b); }} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-accent" />
      </div>
      <div className="flex-1">
        <label className="text-[8px] uppercase tracking-widest text-white/40 mb-2 block">Height (px)</label>
        <input type="number" placeholder="Auto" value={block.height || ''} onChange={e => { const b = [...blocks]; b[idx].height = parseInt(e.target.value); setBlocks(b); }} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-accent" />
      </div>
    </div>
    <input type="text" placeholder="Add a caption..." value={block.caption || ''} onChange={e => { const b = [...blocks]; b[idx].caption = e.target.value; setBlocks(b); }} className="w-full bg-transparent border-b border-white/5 py-2 text-[10px] uppercase tracking-[2px] font-bold outline-none focus:border-accent transition-all placeholder:text-white/20" />
  </div>
);

export const ModelBlock = ({ block, idx, blocks, setBlocks, upload, uploading, setUploading, fileRefs }: any) => (
  <div className="space-y-4">
    <div className="aspect-video bg-black rounded-xl overflow-hidden border border-white/10 relative group/mod">
      <input type="file" accept=".glb" ref={el => fileRefs.current[block.id] = el} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, (url: string) => { const b = [...blocks]; b[idx].content = url; setBlocks(b); }, (v: boolean) => setUploading(v ? block.id : null)); }} />
      {block.content ? (
        <>
          {/* @ts-ignore */}
          <model-viewer src={block.content} auto-rotate camera-controls style={{ width: '100%', height: '100%' }} />
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/mod:opacity-100 flex items-center justify-center transition-all"><button onClick={() => fileRefs.current[block.id]?.click()} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-6 py-3 rounded-full">Replace Model</button></div>
        </>
      ) : (
        <div onClick={() => fileRefs.current[block.id]?.click()} className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/20 cursor-pointer">
          {uploading === block.id ? <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" /> : <><Box size={40} /><span className="text-[10px] font-bold uppercase tracking-widest">Upload Model</span></>}
        </div>
      )}
    </div>
    <div className="flex items-center gap-6">
      <div className="flex-1">
        <label className="text-[8px] uppercase tracking-widest text-white/40 mb-2 block">Width (px)</label>
        <input type="number" placeholder="1000" value={block.width || ''} onChange={e => { const b = [...blocks]; b[idx].width = parseInt(e.target.value); setBlocks(b); }} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-accent" />
      </div>
      <div className="flex-1">
        <label className="text-[8px] uppercase tracking-widest text-white/40 mb-2 block">Height (px)</label>
        <input type="number" placeholder="Auto" value={block.height || ''} onChange={e => { const b = [...blocks]; b[idx].height = parseInt(e.target.value); setBlocks(b); }} className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-xs outline-none focus:border-accent" />
      </div>
    </div>
    <input type="text" placeholder="Add a model description..." value={block.caption || ''} onChange={e => { const b = [...blocks]; b[idx].caption = e.target.value; setBlocks(b); }} className="w-full bg-transparent border-b border-white/5 py-2 text-[10px] uppercase tracking-[2px] font-bold outline-none focus:border-accent transition-all placeholder:text-white/20" />
  </div>
);

export const SplitBlock = ({ block, idx, blocks, setBlocks, updateBlock, upload, uploading, setUploading, fileRefs }: any) => (
  <div className={`flex flex-col lg:flex-row gap-12 items-center ${block.reverse ? 'lg:flex-row-reverse' : ''}`}>
    <div className="flex-1 w-full"><TextEditorBlock id={block.id} content={block.content} onChange={(val: string) => updateBlock(idx, val)} /></div>
    <div className="flex-1 w-full flex flex-col gap-4">
      <div className="flex bg-white/5 p-1 rounded-xl w-fit">
        <button onClick={() => { const b = [...blocks]; b[idx].splitType = 'image'; setBlocks(b); }} className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg transition-all ${(block.splitType || 'image') === 'image' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>Image</button>
        <button onClick={() => { const b = [...blocks]; b[idx].splitType = 'model'; setBlocks(b); }} className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg transition-all ${block.splitType === 'model' ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}>3D Model</button>
      </div>
      <div className="w-full aspect-square bg-white/[0.02] border border-white/10 rounded-2xl relative group/split overflow-hidden">
        {(block.splitType || 'image') === 'image' ? (
          <>
            <input type="file" accept="image/*" ref={el => fileRefs.current[block.id] = el} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, (url: string) => { const b = [...blocks]; b[idx].imageUrl = url; setBlocks(b); }, (v: boolean) => setUploading(v ? block.id : null)); }} />
            {block.imageUrl ? (
              <><img src={block.imageUrl} className="w-full h-full object-cover" alt="" /><div className="absolute inset-0 bg-black/60 opacity-0 group-hover/split:opacity-100 flex items-center justify-center transition-all"><button onClick={() => fileRefs.current[block.id]?.click()} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-6 py-3 rounded-full">Replace Image</button></div></>
            ) : (
              <div onClick={() => fileRefs.current[block.id]?.click()} className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/20 cursor-pointer">{uploading === block.id ? <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" /> : <><ImageIcon size={32} /><span className="text-[10px] font-bold uppercase tracking-widest">Add Image</span></>}</div>
            )}
          </>
        ) : (
          <>
            <input type="file" accept=".glb" ref={el => fileRefs.current[block.id + '_model'] = el} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, (url: string) => { const b = [...blocks]; b[idx].modelUrl = url; setBlocks(b); }, (v: boolean) => setUploading(v ? block.id : null)); }} />
            {block.modelUrl ? (
              <div className="w-full h-full relative"><div className="w-full h-full flex items-center justify-center bg-black/40"><Box size={40} className="text-accent" /></div><div className="absolute inset-0 bg-black/60 opacity-0 group-hover/split:opacity-100 flex items-center justify-center transition-all"><button onClick={() => fileRefs.current[block.id + '_model']?.click()} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-6 py-3 rounded-full">Replace Model</button></div></div>
            ) : (
              <div onClick={() => fileRefs.current[block.id + '_model']?.click()} className="w-full h-full flex flex-col items-center justify-center gap-4 text-white/20 cursor-pointer">{uploading === block.id ? <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" /> : <><Box size={32} /><span className="text-[10px] font-bold uppercase tracking-widest">Add .GLB Model</span></>}</div>
            )}
          </>
        )}
        <button onClick={() => { const b = [...blocks]; b[idx].reverse = !b[idx].reverse; setBlocks(b); }} className="absolute bottom-4 right-4 p-3 bg-black/80 rounded-full border border-white/10 hover:bg-accent transition-all text-white"><Columns size={14} /></button>
      </div>
    </div>
  </div>
);

export const GalleryBlock = ({ block, idx, blocks, setBlocks, upload, fileRefs }: any) => (
  <div className="space-y-6">
    <div className="flex bg-white/5 p-1 rounded-xl w-fit">
      {['grid', 'masonry', 'carousel'].map(l => (
        <button 
          key={l}
          onClick={() => { const b = [...blocks]; b[idx].size = l as any; setBlocks(b); }}
          className={`px-4 py-2 text-[8px] font-bold uppercase tracking-widest rounded-lg transition-all ${(block.size || 'grid') === l ? 'bg-white text-black' : 'text-white/60 hover:text-white'}`}
        >
          {l}
        </button>
      ))}
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {(block.gallery || []).map((img: any, gIdx: number) => {
        const url = typeof img === 'string' ? img : img.url;
        const size = typeof img === 'string' ? 'normal' : (img.size || 'normal');
        return (
          <div 
            key={gIdx} 
            draggable
            onDragStart={(e) => e.dataTransfer.setData('gIdx', gIdx.toString())}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              const fromIdx = parseInt(e.dataTransfer.getData('gIdx'));
              const toIdx = gIdx;
              if (fromIdx === toIdx) return;
              const b = [...blocks];
              const items = [...b[idx].gallery];
              const [removed] = items.splice(fromIdx, 1);
              items.splice(toIdx, 0, removed);
              b[idx].gallery = items;
              setBlocks(b);
            }}
            className={`relative group/gal rounded-xl overflow-hidden border border-white/10 bg-white/5 cursor-move active:scale-95 transition-all ${
              size === 'wide' ? 'md:col-span-2 aspect-[2/1]' : 
              size === 'tall' ? 'md:row-span-2 aspect-[1/2]' : 
              size === 'big' ? 'md:col-span-2 md:row-span-2 aspect-square' : 'aspect-square'
            }`}
          >
            <img src={url} className="w-full h-full object-cover pointer-events-none" alt="" />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover/gal:opacity-100 flex flex-col items-center justify-center gap-2 transition-all">
              <div className="flex gap-1">
                {['normal', 'wide', 'tall', 'big'].map(s => (
                  <button 
                    key={s}
                    onClick={(e) => {
                      e.stopPropagation();
                      const b = [...blocks];
                      const current = typeof b[idx].gallery[gIdx] === 'string' ? { url: b[idx].gallery[gIdx] } : b[idx].gallery[gIdx];
                      b[idx].gallery[gIdx] = { ...current, size: s };
                      setBlocks(b);
                    }}
                    className={`px-2 py-1 text-[7px] font-bold uppercase rounded ${size === s ? 'bg-accent text-white' : 'bg-white/20 text-white hover:bg-white/40'}`}
                  >
                    {s[0]}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[7px] uppercase font-bold text-white/40">Pos</span>
                <input 
                  type="number" 
                  value={gIdx + 1} 
                  onClick={e => e.stopPropagation()}
                  onChange={e => {
                    const toIdx = parseInt(e.target.value) - 1;
                    if (isNaN(toIdx) || toIdx < 0 || toIdx >= block.gallery.length) return;
                    const b = [...blocks];
                    const items = [...b[idx].gallery];
                    const [removed] = items.splice(gIdx, 1);
                    items.splice(toIdx, 0, removed);
                    b[idx].gallery = items;
                    setBlocks(b);
                  }}
                  className="w-8 bg-white/10 border border-white/20 rounded text-[8px] text-center text-white outline-none"
                />
              </div>
              <input 
                type="text" 
                placeholder="Add text..." 
                value={typeof img === 'string' ? '' : (img.caption || '')}
                onClick={e => e.stopPropagation()}
                onChange={e => {
                  const b = [...blocks];
                  const current = typeof b[idx].gallery[gIdx] === 'string' ? { url: b[idx].gallery[gIdx] } : b[idx].gallery[gIdx];
                  b[idx].gallery[gIdx] = { ...current, caption: e.target.value };
                  setBlocks(b);
                }}
                className="mt-2 w-[80%] bg-white/10 border border-white/20 rounded px-2 py-1 text-[8px] outline-none text-white placeholder:text-white/40 text-center"
              />
              <button 
                onClick={(e) => { e.stopPropagation(); const b = [...blocks]; b[idx].gallery = b[idx].gallery.filter((_: any, i: number) => i !== gIdx); setBlocks(b); }} 
                className="text-[10px] text-red-500 font-bold uppercase tracking-widest mt-2 hover:text-red-400"
              >
                Remove
              </button>
            </div>
          </div>
        );
      })}
      <div 
        onClick={() => fileRefs.current[`${block.id}-gal`]?.click()} 
        className="aspect-square bg-white/[0.02] border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center gap-2 text-white/20 cursor-pointer hover:bg-white/[0.04] transition-all"
      >
        <Plus size={24} /><span className="text-[10px] font-bold uppercase tracking-widest">Add</span>
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          ref={el => fileRefs.current[`${block.id}-gal`] = el} 
          className="hidden" 
          onChange={e => { 
            const files = Array.from(e.target.files || []); 
            files.forEach(f => upload(f, (url: string) => { 
              const b = [...blocks]; 
              b[idx].gallery = [...(b[idx].gallery || []), { url, size: 'normal' }]; 
              setBlocks(b); 
            }, () => {})); 
          }} 
        />
      </div>
    </div>
  </div>
);
