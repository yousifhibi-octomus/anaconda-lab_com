import React from 'react';
import { ProjectSection } from '../data/projects';
import { useLightbox } from '../context/LightboxContext';

interface ProjectSectionsProps {
  sections: ProjectSection[];
  allImages: { url: string; description?: string }[];
}

const ProjectSections: React.FC<ProjectSectionsProps> = ({ sections, allImages }) => {
  const { openLightbox } = useLightbox();

  const handleImageClick = (url: string) => {
    const index = allImages.findIndex(img => img.url === url);
    openLightbox(index >= 0 ? index : 0, allImages);
  };

  return (
    <div className="project-content-sections">
      {sections.map((section, i) => (
        <div key={i} className={`flex flex-col lg:flex-row items-center gap-16 mb-32 ${section.type === 'image-right' ? 'lg:flex-row-reverse' : ''}`}>
          <div className="lg:w-1/2">
            {section.type === '3d-model' ? (
              <div className="w-full aspect-[4/3] bg-black/20 border border-white/10 overflow-hidden relative group">
                {/* eslint-disable-next-line react/no-unknown-property */}
                <model-viewer
                  src={section.modelUrl}
                  alt={section.title}
                  auto-rotate="true"
                  camera-controls="true"
                  touch-action="pan-y"
                  style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }}
                  shadow-intensity="1"
                ></model-viewer>
                <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Interactive 3D Model
                </div>
              </div>
            ) : (
              <img 
                src={section.image} 
                alt={section.title} 
                className="w-full aspect-[4/3] object-cover border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000 cursor-pointer" 
                onClick={() => section.image && handleImageClick(section.image)}
              />
            )}
          </div>
          <div className="lg:w-1/2">
            <h3 className="text-3xl font-display font-bold mb-6">{section.title}</h3>
            <p className="text-lg leading-relaxed opacity-60">
              {section.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectSections;
