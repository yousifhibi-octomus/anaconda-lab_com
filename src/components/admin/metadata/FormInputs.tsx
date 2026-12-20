import React from 'react';
import { Check, Plus, X } from 'lucide-react';
import { RichTextEditor } from '../RichTextEditor';

export const MultiSelect = ({ label, options, value, onChange }: { label: string, options: string[], value: string, onChange: (val: string) => void }) => {
  const [isAdding, setIsAdding] = React.useState(false);
  const [newVal, setNewVal] = React.useState('');
  const currentCats = (value || '').split(',').map(s => s.trim()).filter(Boolean);
  const allOptions = Array.from(new Set([...options, ...currentCats]));

  const toggle = (cat: string) => {
    const isSelected = currentCats.includes(cat);
    const updated = isSelected ? currentCats.filter(c => c !== cat) : [...currentCats, cat];
    onChange(updated.join(', '));
  };

  return (
    <div className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <label className="text-[10px] text-white/60 uppercase font-bold tracking-widest">{label}</label>
        {!isAdding ? (
          <button onClick={() => setIsAdding(true)} className="text-[10px] text-accent font-bold uppercase tracking-widest flex items-center gap-1 hover:opacity-80"><Plus size={10} /> Add New</button>
        ) : (
          <div className="flex items-center gap-2">
            <input 
              autoFocus 
              value={newVal} 
              onChange={e => setNewVal(e.target.value)} 
              onKeyDown={e => { if (e.key === 'Enter') { toggle(newVal); setNewVal(''); setIsAdding(false); } }}
              placeholder="Type & Enter..."
              className="bg-white/5 border border-white/10 px-3 py-1 rounded-lg text-[10px] outline-none focus:border-accent"
            />
            <button onClick={() => setIsAdding(false)} className="text-white/40 hover:text-white"><X size={12} /></button>
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {allOptions.map(o => {
          const isSelected = currentCats.includes(o);
          return (
            <button 
              key={o}
              onClick={() => toggle(o)}
              className={`px-4 py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2 ${isSelected ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-white/5 text-white/60 hover:bg-white/10'}`}
            >
              {isSelected && <Check size={12} />}
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export interface TextAreaFieldProps {
  label: string;
  icon: React.ReactNode;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export const TextAreaField = ({ label, icon, value, onChange, placeholder }: TextAreaFieldProps) => (
  <div className="space-y-3">
    <label className="flex items-center gap-2 text-[10px] text-white/60 uppercase font-bold tracking-widest">
      {icon} {label}
    </label>
    <RichTextEditor 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder} 
    />
  </div>
);

export interface InputFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}

export const InputField = ({ label, value, onChange, placeholder, className = "" }: InputFieldProps) => (
  <div className={className}>
    <label className="text-[10px] text-white/60 uppercase font-bold mb-3 block tracking-widest">{label}</label>
    <input type="text" value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder} className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 rounded-2xl text-sm outline-none focus:border-accent transition-all" />
  </div>
);
