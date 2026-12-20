import React from 'react';
import { Settings } from 'lucide-react';
import { CourseForm, NewsForm, PublicationForm, ProductForm, ProjectForm, AboutForm, ModuleForm } from './metadata/TypeForms';

interface MetadataEditorProps {
  type: string;
  meta: any;
  setMeta: (meta: any) => void;
  upload: any;
  featUpload: boolean;
  setFeatUpload: (v: boolean) => void;
  featRef: any;
}

export const MetadataEditor: React.FC<MetadataEditorProps> = ({ 
  type, meta, setMeta, upload, featUpload, setFeatUpload, featRef 
}) => {
  const commonProps = { meta, setMeta, upload, featUpload, setFeatUpload, featRef };

  return (
    <div className="mb-24 p-10 bg-white/[0.02] border border-white/5 rounded-[3rem]">
      <div className="flex items-center gap-3 mb-10">
        <Settings size={14} className="text-accent" />
        <span className="text-[10px] font-bold uppercase tracking-[3px] text-white/60">Metadata</span>
      </div>

      {type === 'courses' && <CourseForm {...commonProps} />}
      {type === 'news' && <NewsForm {...commonProps} />}
      {type === 'publications' && <PublicationForm {...commonProps} />}
      {type === 'products' && <ProductForm {...commonProps} />}
      {type === 'about' && <AboutForm {...commonProps} />}
      {(type === 'projects' || (!['courses', 'news', 'publications', 'products', 'about'].includes(type))) && (
        <ProjectForm {...commonProps} />
      )}
    </div>
  );
};
