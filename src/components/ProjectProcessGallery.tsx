import React from 'react';
import { useLightbox } from '../context/LightboxContext';

interface ProjectProcessGalleryProps {
  images: string[];
  allImages: { url: string; description?: string }[];
}

const ProjectProcessGallery: React.FC<ProjectProcessGalleryProps> = ({ images, allImages }) => {
  const { openLightbox } = useLightbox();

  if (!images || images.length === 0) return null;

  const handleImageClick = (url: string) => {
    const index = allImages.findIndex(img => img.url === url);
    openLightbox(index >= 0 ? index : 0, allImages);
  };

  return (
    <div className="project-gallery-section mb-32">
      <h3 className="text-xl font-display font-bold mb-12 opacity-40 uppercase tracking-widest text-center">
        Process &amp; Visuals
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {images.map((img, i) => (
          <button
            key={i}
            className="aspect-square overflow-hidden border border-white/10 group focus:outline-none"
            onClick={() => handleImageClick(img)}
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProjectProcessGallery;

