import React from 'react';
import { Download, Plus, X, FileText, Image as ImageIcon } from 'lucide-react';

export interface ResourceUploaderProps {
  label: string;
  resources: { name: string; url: string }[];
  onUpdate: (resources: { name: string; url: string }[]) => void;
  upload: any;
}

export const ResourceUploader = ({ label, resources, onUpdate, upload }: ResourceUploaderProps) => {
  const [isUploading, setIsUploading] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-[10px] text-white/60 uppercase font-bold tracking-widest">
          <Download size={12} /> {label}
        </label>
        <button 
          onClick={() => fileRef.current?.click()}
          className="flex items-center gap-2 text-[10px] text-accent font-bold uppercase tracking-widest hover:opacity-80 transition-all"
        >
          {isUploading ? <div className="animate-spin w-3 h-3 border border-accent border-t-transparent rounded-full" /> : <Plus size={10} />}
          Add Resource
        </button>
        <input 
          type="file" 
          ref={fileRef} 
          className="hidden" 
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) {
              upload(f, (url: string) => {
                onUpdate([...resources, { name: f.name, url }]);
              }, setIsUploading);
            }
          }}
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((res: any, idx: number) => (
          <div key={idx} className="flex items-center justify-between bg-white/[0.03] border border-white/5 p-4 rounded-xl group/res hover:bg-white/[0.06] transition-all">
            <div className="flex items-center gap-3 min-w-0">
              <FileText size={14} className="text-white/20" />
              <span className="text-[10px] font-bold text-white/60 truncate">{res.name}</span>
            </div>
            <button 
              onClick={() => onUpdate(resources.filter((_: any, i: number) => i !== idx))}
              className="text-white/20 hover:text-red-500 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {resources.length === 0 && (
          <div className="col-span-2 text-center py-8 border border-dashed border-white/5 rounded-2xl opacity-20">
            <p className="text-[10px] font-bold uppercase tracking-widest italic">No materials uploaded</p>
          </div>
        )}
      </div>
    </div>
  );
};

export interface MediaUploaderProps {
  label: string;
  value: string;
  onUpload: (url: string) => void;
  upload: any;
  isUploading: boolean;
  setIsUploading: (v: boolean) => void;
  innerRef: any;
  aspect?: string;
}

export const MediaUploader = ({ label, value, onUpload, upload, isUploading, setIsUploading, innerRef, aspect = "aspect-video max-w-2xl" }: MediaUploaderProps) => (
  <div>
    <label className="text-[10px] text-white/60 uppercase font-bold mb-4 block tracking-widest">{label}</label>
    <input type="file" accept="image/*" ref={innerRef} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) upload(f, onUpload, setIsUploading); }} />
    {value ? (
      <div className={`relative group rounded-3xl overflow-hidden border border-white/10 ${aspect}`}>
        <img src={value} className="w-full h-full object-cover" alt="" />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all"><button onClick={() => innerRef.current?.click()} className="text-[10px] font-bold uppercase tracking-widest bg-white text-black px-6 py-3 rounded-full">Replace Image</button></div>
      </div>
    ) : (
      <div onClick={() => innerRef.current?.click()} className={`w-full ${aspect} bg-white/[0.02] border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-4 text-white/40 cursor-pointer hover:bg-white/[0.04] transition-all`}>
        {isUploading ? <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full" /> : <><ImageIcon size={32} /><span className="text-[10px] font-bold uppercase tracking-widest">Upload Media</span></>}
      </div>
    )}
  </div>
);

export interface FileUploaderProps {
  label: string;
  value: string;
  onUpload: (url: string) => void;
  upload: any;
  accept?: string;
  icon?: React.ReactNode;
}

export const FileUploader = ({ label, value, onUpload, upload, accept = "*", icon }: FileUploaderProps) => {
  const [isUploading, setIsUploading] = React.useState(false);
  const fileRef = React.useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3">
      <label className="text-[10px] text-white/60 uppercase font-bold tracking-widest block">{label}</label>
      <div className="flex items-center gap-4">
        <div 
          onClick={() => fileRef.current?.click()}
          className="flex-1 flex items-center justify-between bg-white/[0.03] border border-white/10 px-5 py-4 rounded-2xl cursor-pointer hover:bg-white/[0.06] transition-all group"
        >
          <div className="flex items-center gap-3 min-w-0">
            {isUploading ? (
              <div className="animate-spin w-4 h-4 border border-accent border-t-transparent rounded-full" />
            ) : (
              icon || <FileText size={16} className="text-white/40" />
            )}
            {value ? (
              <a 
                href={value} 
                target="_blank" 
                rel="noopener noreferrer" 
                onClick={e => e.stopPropagation()}
                className="text-sm text-white/60 hover:text-accent truncate transition-colors font-bold"
              >
                {value.split('/').pop()}
              </a>
            ) : (
              <span className="text-sm text-white/60 truncate">
                No file uploaded
              </span>
            )}
          </div>
          <button className="text-[10px] font-bold uppercase tracking-widest text-accent hover:opacity-80">
            {value ? "Replace" : "Upload"}
          </button>
        </div>
        {value && (
          <button 
            onClick={() => onUpload('')}
            className="p-4 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <input 
        type="file" 
        ref={fileRef} 
        className="hidden" 
        accept={accept} 
        onChange={e => {
          const f = e.target.files?.[0];
          if (f) upload(f, onUpload, setIsUploading);
        }} 
      />
    </div>
  );
};
