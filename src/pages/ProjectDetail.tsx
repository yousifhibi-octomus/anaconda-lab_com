import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { dataService } from '../services/DataService';
import ProjectSections from '../components/ProjectSections';
import DynamicRenderer from '../components/DynamicRenderer';
import { useLightbox } from '../context/LightboxContext';
import { ArrowLeft } from 'lucide-react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        'auto-rotate'?: string;
        'camera-controls'?: string;
        'touch-action'?: string;
        'shadow-intensity'?: string;
      };
    }
  }
}

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [project, setProject] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);
  const { openLightbox } = useLightbox();

  React.useEffect(() => {
    const load = async () => {
      await dataService.init();
      const item = dataService.getProjectById(id || '');
      setProject(item);
      setLoading(false);
    };
    load();
  }, [id]);

  if (loading) return <div className="h-screen flex items-center justify-center"><div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></div>;
  if (!project) return <div className="h-screen flex flex-col items-center justify-center"><h2>Project not found</h2><Link to="/projects" className="cesis_button mt-6">Back</Link></div>;

  const blockImages: { url: string; description: string }[] = [];
  const extractFromBlocks = (blocks: any[]) => {
    blocks.forEach(b => {
      if (b.type === 'image' && b.content) {
        blockImages.push({ url: b.content, description: b.caption || project.title });
      } else if (b.type === 'gallery' && b.gallery) {
        b.gallery.forEach((g: any) => {
          const url = typeof g === 'string' ? g : g.url;
          blockImages.push({ url, description: (typeof g !== 'string' && g.caption) || project.title });
        });
      } else if (b.type === 'split' && b.imageUrl) {
        blockImages.push({ url: b.imageUrl, description: project.title });
      }
    });
  };

  if (project.blocks) extractFromBlocks(project.blocks);

  const firstImage = project.images?.[0];
  const mainImg = project.image || project.thumb || ((firstImage as any)?.url || firstImage as string) || project.img || project.gallery?.[0]?.url;
  
  const projectGalleryUrls = project.images 
    ? project.images.map((g: any) => typeof g === 'string' ? g : g.url) 
    : (project.gallery ? project.gallery.map((g: any) => typeof g === 'string' ? g : g.url) : []);
    
  const galleryImages = projectGalleryUrls.map((url: string) => ({ url, description: 'Project Visual' }));
  const sectionImages = (project.sections || [])
    .filter((s: any) => s.image)
    .map((s: any) => ({ url: s.image!, description: s.title }));
  
  const allProjectImagesUnfiltered = [
    ...(mainImg ? [{ url: mainImg, description: project.title }] : []),
    ...galleryImages,
    ...sectionImages,
    ...blockImages
  ];

  const seen = new Set();
  const allProjectImages = allProjectImagesUnfiltered.filter(img => {
    if (seen.has(img.url)) return false;
    seen.add(img.url);
    return true;
  });
  
  const handleMainImageClick = () => {
    if (allProjectImages.length > 0) {
      openLightbox(0, allProjectImages);
    } else if (mainImg) {
      openLightbox(0, [{ url: mainImg, description: project.title }]);
    }
  };

  return (
    <main className="bg-[#050505] text-white min-h-screen">
      {/* Cinematic Hero Section */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-end">
        <div className="absolute inset-0 z-0 cursor-pointer" onClick={handleMainImageClick}>
          {(project as any).modelUrl ? (
            <model-viewer 
              src={(project as any).modelUrl} 
              auto-rotate="true" 
              camera-controls="true" 
              style={{ width: '100%', height: '100%', backgroundColor: '#000' }} 
            />
          ) : (
            <img 
              src={mainImg} 
              alt={project.title} 
              className="w-full h-full object-cover transition-transform duration-[3s] hover:scale-105" 
            />
          )}
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent pointer-events-none" />

        {/* Top Navigation */}
        <div className="absolute top-0 left-0 w-full p-8 z-20 pointer-events-none">
          <Link to="/projects" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors pointer-events-auto text-[10px] uppercase tracking-widest font-bold">
            <ArrowLeft size={16} /> Back to Projects
          </Link>
        </div>

        {/* Hero Content */}
        <div className="relative z-20 w-full max-w-[1400px] mx-auto px-8 md:px-16 pb-16 md:pb-24">
          <span 
            className="inline-block px-4 py-2 bg-white/10 backdrop-blur-md rounded-full uppercase tracking-[4px] text-[10px] font-bold mb-6 border border-white/10 shadow-xl"
            style={{ color: '#10b981' }}
          >
            {project.category} {project.sub && `/ ${project.sub}`}
          </span>
          <h1 className="text-5xl md:text-8xl lg:text-[9rem] font-display font-bold leading-[0.9] tracking-tighter mb-12 drop-shadow-2xl">
            {project.title}
          </h1>

          {/* Project Metadata */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-8">
            {(project as any).year && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/40 mb-2 font-bold">Year</p>
                <p className="text-lg md:text-xl font-light text-white">{(project as any).year}</p>
              </div>
            )}
            {(project as any).status && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/40 mb-2 font-bold">Status</p>
                <p className="text-lg md:text-xl font-light text-white capitalize">{(project as any).status}</p>
              </div>
            )}
            {((project as any).location || project.sub) && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/40 mb-2 font-bold">Location</p>
                <p className="text-lg md:text-xl font-light text-white capitalize">{(project as any).location || project.sub}</p>
              </div>
            )}
            {(project as any).modelUrl && (
              <div>
                <p className="text-[9px] uppercase tracking-[3px] text-white/40 mb-2 font-bold">Experience</p>
                <p className="text-lg md:text-xl font-light text-accent">Interactive 3D</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Content Section */}
      <div className="bg-[#050505] relative z-20">
        <section className="w-full max-w-[1000px] mx-auto px-8 md:px-16 py-24 md:py-32">
          <div className="w-full">
            {(project as any).blocks ? (
              <DynamicRenderer blocks={(project as any).blocks} allImages={allProjectImages} />
            ) : (
              <div className="text-2xl md:text-3xl leading-[1.6] opacity-90 font-light font-display ql-editor" dangerouslySetInnerHTML={{ __html: project.desc || project.summary || '' }} />
            )}
          </div>
        </section>

        {project.sections && project.sections.length > 0 && (
          <div className="px-8 md:px-16 pb-24 max-w-[1400px] mx-auto">
            <ProjectSections sections={project.sections} allImages={allProjectImages} />
          </div>
        )}

        <section className="w-full border-t border-white/5 py-32 text-center bg-gradient-to-b from-transparent to-black">
           <span className="text-[10px] uppercase tracking-[4px] font-bold block mb-4" style={{ color: '#10b981' }}>Next Steps</span>
           <h2 className="text-5xl md:text-6xl font-display font-bold mb-12">Interested in collaborating?</h2>
           <Link to="/contact" className="inline-flex items-center justify-center px-10 py-5 bg-white text-black font-bold uppercase tracking-[2px] text-xs hover:bg-accent hover:text-white transition-all duration-300 rounded-full">
             Get in touch
           </Link>
        </section>
      </div>
    </main>
  );
};

export default ProjectDetail;
