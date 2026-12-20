import React from 'react';
import { AlignLeft, MessageSquare, FileText, Download, Plus, Image as ImageIcon, X } from 'lucide-react';
import { MediaUploader, MultiSelect, InputField, TextAreaField, ResourceUploader, FileUploader } from './FormFields';

interface FormProps {
  meta: any;
  setMeta: (meta: any) => void;
  upload: any;
  featUpload: boolean;
  setFeatUpload: (v: boolean) => void;
  featRef: any;
}

export const CheckboxField = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: (val: boolean) => void }) => (
  <div className="mb-6">
    <button
      onClick={() => onChange(!checked)}
      type="button"
      className={`w-full p-5 rounded-2xl border text-left transition-all flex items-center justify-between group ${
        checked 
          ? 'bg-[#10b981]/10 border-[#10b981] text-white shadow-lg shadow-[#10b981]/10' 
          : 'bg-white/[0.03] border-white/10 text-white/60 hover:bg-white/5 hover:border-white/20'
      }`}
    >
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-bold uppercase tracking-widest text-white">{label}</span>
        <span className="text-[9px] font-medium text-white/40">If enabled, this course will link directly to the contact page instead of showing details.</span>
      </div>
      <div className={`w-10 h-6 rounded-full p-1 transition-all shrink-0 ${checked ? 'bg-[#10b981]' : 'bg-white/10'}`}>
        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-all ${checked ? 'translate-x-4' : 'translate-x-0'}`} />
      </div>
    </button>
  </div>
);

export const CourseForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="Course Hero Image" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
    <CheckboxField label="Specialized Module (links directly to Contact page)" checked={!!meta.isModule} onChange={(v) => setMeta({ ...meta, isModule: v })} />
    <div className="grid grid-cols-2 gap-8">
      <MultiSelect label="Course Categories" options={['Architecture', 'Interior', 'Art', 'Industrial Design', 'Urban', 'Research']} value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} />
      <MultiSelect label="Course Level" options={['Beginner', 'Intermediate', 'Advanced', 'Professional']} value={meta.courseLevel} onChange={(v) => setMeta({ ...meta, courseLevel: v })} />
      <InputField label="Duration" value={meta.duration} onChange={(v) => setMeta({ ...meta, duration: v })} placeholder="e.g. 4 Weeks" />
      <InputField label="Next Session" value={meta.nextSession} onChange={(v) => setMeta({ ...meta, nextSession: v })} placeholder="October 2026" />
    </div>
    <div className="space-y-8 border-t border-white/5 pt-10">
      <TextAreaField label="Course General Overview" icon={<AlignLeft size={12} />} value={meta.desc} onChange={(v) => setMeta({ ...meta, desc: v })} placeholder="Primary course description..." />
      <TextAreaField label="Course General Q&A" icon={<MessageSquare size={12} />} value={meta.qa} onChange={(v) => setMeta({ ...meta, qa: v })} placeholder="General course questions..." />
      <TextAreaField label="General Course Notes" icon={<FileText size={12} />} value={meta.notes} onChange={(v) => setMeta({ ...meta, notes: v })} placeholder="General technical notes for the entire course..." />
      <ResourceUploader label="Course General Resources" resources={meta.resources || []} onUpdate={(res) => setMeta({ ...meta, resources: res })} upload={upload} />
    </div>
  </div>
);

export const NewsForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="News Header" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
    <div className="grid grid-cols-2 gap-8">
      <MultiSelect label="News Categories" options={['Event', 'Exhibition', 'Publication', 'Award', 'Project Update']} value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} />
      <InputField label="Date" value={meta.year} onChange={(v) => setMeta({ ...meta, year: v })} placeholder="May 24, 2026" />
      <InputField label="Link" value={meta.link} onChange={(v) => setMeta({ ...meta, link: v })} placeholder="https://..." />
      <InputField label="Video Link" value={meta.videoLink} onChange={(v) => setMeta({ ...meta, videoLink: v })} placeholder="https://youtube.com/..." />
    </div>
  </div>
);

export const PublicationForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="Publication Cover" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} aspect="aspect-[3/4] max-w-[300px]" />
    <MultiSelect label="Publication Categories" options={['Magazine', 'Book', 'Journal', 'Catalogue', 'Research Paper']} value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} />
    <div className="grid grid-cols-2 gap-8">
      <InputField label="Publisher" value={meta.publisher} onChange={(v) => setMeta({ ...meta, publisher: v })} />
      <InputField label="Year" value={meta.year} onChange={(v) => setMeta({ ...meta, year: v })} />
      <InputField label="External Link" value={meta.link} onChange={(v) => setMeta({ ...meta, link: v })} className="col-span-2" />
      <div className="col-span-2">
        <FileUploader label="PDF Document" value={meta.pdfLink} onUpload={(url) => setMeta({ ...meta, pdfLink: url })} upload={upload} accept=".pdf" icon={<Download size={16} className="text-accent" />} />
      </div>
    </div>
  </div>
);

export const ProductForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="Product Image" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
    <MultiSelect label="Product Categories" options={['Furniture', 'Lighting', 'Object', 'Fashion', 'Accessory']} value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} />
    <MultiSelect label="Product Status" options={['Available', 'Sold Out', 'Limited Edition', 'Concept', 'Completed']} value={meta.status} onChange={(v) => setMeta({ ...meta, status: v })} />
    <div className="grid grid-cols-2 gap-8">
      <InputField label="Price" value={meta.price} onChange={(v) => setMeta({ ...meta, price: v })} />
      <InputField label="Material" value={meta.material} onChange={(v) => setMeta({ ...meta, material: v })} />
      <InputField label="Dimensions" value={meta.dimensions} onChange={(v) => setMeta({ ...meta, dimensions: v })} />
      <InputField label="Lead Time" value={meta.leadTime} onChange={(v) => setMeta({ ...meta, leadTime: v })} />
    </div>
  </div>
);

export const ProjectForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="Project Header" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
    <MultiSelect label="Project Categories" options={['Architecture', 'Interior', 'Art', 'Industrial Design', 'Urban', 'Research']} value={meta.category} onChange={(v) => setMeta({ ...meta, category: v })} />
    <MultiSelect label="Project Status" options={['Available', 'Sold Out', 'In Progress', 'Concept', 'Completed']} value={meta.status} onChange={(v) => setMeta({ ...meta, status: v })} />
    <div className="grid grid-cols-2 gap-8">
      <InputField label="City" value={meta.city} onChange={(v) => setMeta({ ...meta, city: v })} />
      <InputField label="Country" value={meta.country} onChange={(v) => setMeta({ ...meta, country: v })} />
      <InputField label="Year" value={meta.year} onChange={(v) => setMeta({ ...meta, year: v })} />
      <InputField label="Location Subtitle" value={meta.sub} onChange={(v) => setMeta({ ...meta, sub: v })} />
    </div>
  </div>
);

export const AboutForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => {
  const team = meta.team || [];
  
  const updateMember = (idx: number, data: any) => {
    const updated = [...team];
    updated[idx] = { ...updated[idx], ...data };
    setMeta({ ...meta, team: updated });
  };

  const removeMember = (idx: number) => {
    setMeta({ ...meta, team: team.filter((_: any, i: number) => i !== idx) });
  };

  const addMember = () => {
    setMeta({ ...meta, team: [...team, { name: 'New Member', role: 'Role', img: '', desc: '' }] });
  };

  return (
    <div className="space-y-16">
      <MediaUploader label="Main Team Image" value={meta.image} onUpload={(url: string) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
      <TextAreaField label="About Description" icon={<AlignLeft size={12} />} value={meta.desc} onChange={(v: string) => setMeta({ ...meta, desc: v })} placeholder="Our story..." />
      
      {/* Team Section Editor */}
      <div className="space-y-8 border-t border-white/5 pt-12">
        <div className="flex items-center justify-between">
          <h4 className="text-[10px] font-bold uppercase tracking-[4px] text-accent">Team Members</h4>
          <button type="button" onClick={addMember} className="flex items-center gap-2 text-[10px] text-accent font-bold uppercase tracking-widest hover:opacity-70">
            <Plus size={10} /> Add Member
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {team.map((member: any, idx: number) => (
            <div key={idx} className="bg-white/[0.02] border border-white/5 p-6 rounded-3xl flex items-start gap-6 group">
              <div className="w-24 h-32 rounded-2xl overflow-hidden bg-white/5 shrink-0 border border-white/5 relative">
                {member.img ? (
                  <img src={member.img} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/10"><ImageIcon size={24} /></div>
                )}
                <button 
                  type="button"
                  onClick={() => {
                    const f = document.createElement('input');
                    f.type = 'file';
                    f.accept = 'image/*';
                    f.onchange = (e: any) => {
                      const file = e.target.files?.[0];
                      if (file) upload(file, (url: string) => updateMember(idx, { img: url }), () => {});
                    };
                    f.click();
                  }}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all text-[8px] font-bold uppercase tracking-widest"
                >
                  Upload
                </button>
              </div>
              <div className="flex-1 grid grid-cols-1 gap-4">
                <InputField label="Full Name" value={member.name} onChange={(v) => updateMember(idx, { name: v })} />
                <InputField label="Role / Title" value={member.role} onChange={(v) => updateMember(idx, { role: v })} />
                <div className="space-y-3">
                  <label className="text-[10px] text-white/60 uppercase font-bold tracking-widest block">Bio / Short Description</label>
                  <textarea 
                    value={member.desc || ''} 
                    onChange={e => updateMember(idx, { desc: e.target.value })} 
                    placeholder="Enter short bio..." 
                    rows={3}
                    className="w-full bg-white/[0.03] border border-white/10 px-5 py-4 rounded-2xl text-sm outline-none focus:border-accent transition-all text-white placeholder-white/20 resize-y"
                  />
                </div>
              </div>
              <button type="button" onClick={() => removeMember(idx)} className="text-white/10 hover:text-red-500 transition-colors p-2">
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-12 border-t border-white/5 pt-12">
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-widest text-accent font-bold">London Office</h4>
          <InputField label="London Title" value={meta.lonTitle} onChange={(v: string) => setMeta({ ...meta, lonTitle: v })} />
          <InputField label="London Address 1" value={meta.lonAddr1} onChange={(v: string) => setMeta({ ...meta, lonAddr1: v })} />
          <InputField label="London Address 2" value={meta.lonAddr2} onChange={(v: string) => setMeta({ ...meta, lonAddr2: v })} />
          <InputField label="London Email" value={meta.lonEmail} onChange={(v: string) => setMeta({ ...meta, lonEmail: v })} />
          <InputField label="London Phone" value={meta.lonPhone} onChange={(v: string) => setMeta({ ...meta, lonPhone: v })} />
        </div>
        <div className="space-y-6">
          <h4 className="text-[10px] uppercase tracking-widest text-accent font-bold">Haifa Office</h4>
          <InputField label="Haifa Title" value={meta.haiTitle} onChange={(v: string) => setMeta({ ...meta, haiTitle: v })} />
          <InputField label="Haifa Address 1" value={meta.haiAddr1} onChange={(v: string) => setMeta({ ...meta, haiAddr1: v })} />
          <InputField label="Haifa Address 2" value={meta.haiAddr2} onChange={(v: string) => setMeta({ ...meta, haiAddr2: v })} />
          <InputField label="Haifa Email" value={meta.haiEmail} onChange={(v: string) => setMeta({ ...meta, haiEmail: v })} />
          <InputField label="Haifa Phone" value={meta.haiPhone} onChange={(v: string) => setMeta({ ...meta, haiPhone: v })} />
        </div>
      </div>
    </div>
  );
};

export const ModuleForm = ({ meta, setMeta, upload, featUpload, setFeatUpload, featRef }: FormProps) => (
  <div className="space-y-12">
    <MediaUploader label="Module Hero Image" value={meta.image} onUpload={(url) => setMeta({ ...meta, image: url })} upload={upload} isUploading={featUpload} setIsUploading={setFeatUpload} innerRef={featRef} />
    <div className="grid grid-cols-1 gap-8">
      <MultiSelect label="Module Tag" options={['Algorithmic', 'Materials', 'Generative', 'Robotic', 'Software', 'Fabrication']} value={meta.tag} onChange={(v) => setMeta({ ...meta, tag: v })} />
    </div>
  </div>
);
