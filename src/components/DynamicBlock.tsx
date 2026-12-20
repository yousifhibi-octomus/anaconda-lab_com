import React from 'react';
import { useLightbox } from '../context/LightboxContext';

export const DynamicBlock: React.FC<{ block: any, allImages?: { url: string; description: string }[] }> = ({ block, allImages }) => {
  const { openLightbox } = useLightbox();

  const handleImageClick = (url: string) => {
    if (allImages && allImages.length > 0) {
      const idx = allImages.findIndex(img => img.url === url);
      openLightbox(idx >= 0 ? idx : 0, allImages);
    } else {
      openLightbox(0, [{ url, description: block.caption || 'Image Detail' }]);
    }
  };

  const handleGalleryClick = (index: number) => {
    const localImages = block.gallery.map((item: any) => ({
      url: typeof item === 'string' ? item : item.url,
      description: (typeof item !== 'string' && item.caption) || block.caption || 'Gallery Image'
    }));

    if (allImages && allImages.length > 0) {
      const firstUrl = localImages[index].url;
      const idx = allImages.findIndex(img => img.url === firstUrl);
      openLightbox(idx >= 0 ? idx : 0, allImages);
    } else {
      openLightbox(index, localImages);
    }
  };

  switch (block.type) {
    case 'text':
      return (
        <div 
          className="dynamic-text-block ql-editor text-lg leading-relaxed opacity-90 max-w-4xl mx-auto"
          dangerouslySetInnerHTML={{ __html: block.content }} 
        />
      );
    
    case 'image':
      return block.content && (
        <div className={`w-full flex ${block.align === 'left' ? 'justify-start' : block.align === 'right' ? 'justify-end' : 'justify-center'}`}>
          <div className="flex flex-col" style={{ width: block.width ? `${block.width}px` : '100%', maxWidth: '100%' }}>
            <div 
              className="overflow-hidden rounded-xl border border-white/10 shadow-2xl cursor-pointer group"
              onClick={() => handleImageClick(block.content)}
            >
              <img 
                src={block.content} 
                alt="" 
                className="w-full transition-transform duration-700 group-hover:scale-105" 
                style={{ height: block.height ? `${block.height}px` : 'auto', objectFit: block.height ? (block.objectFit || 'cover') : 'initial' }} 
              />
            </div>
            {block.caption && <p className="mt-4 text-[10px] uppercase tracking-[3px] font-bold text-white/40 text-center">{block.caption}</p>}
          </div>
        </div>
      );

    case 'model':
      return block.content && (
        <div className={`w-full flex ${block.align === 'left' ? 'justify-start' : block.align === 'right' ? 'justify-end' : 'justify-center'}`}>
          <div className="flex flex-col" style={{ width: block.width ? `${block.width}px` : '100%', maxWidth: '100%' }}>
            <div className="aspect-video bg-black/20 border border-white/10 rounded-xl overflow-hidden relative group" style={{ width: '100%', height: block.height ? `${block.height}px` : 'auto', aspectRatio: block.height ? 'auto' : '16/9' }}>
              {/* @ts-ignore */}
              <model-viewer src={block.content} auto-rotate={block.autoRotate !== false ? "true" : "false"} camera-controls="true" style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }} />
              <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-4 py-2 text-[10px] uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Interactive 3D Model</div>
            </div>
            {block.caption && <p className="mt-4 text-[10px] uppercase tracking-[3px] font-bold text-white/40 text-center">{block.caption}</p>}
          </div>
        </div>
      );

    case 'video':
      return block.content && (
        <div className={`w-full flex ${block.align === 'left' ? 'justify-start' : block.align === 'right' ? 'justify-end' : 'justify-center'}`}>
          <div className="aspect-video rounded-xl overflow-hidden shadow-2xl border border-white/10" style={{ width: block.width ? `${block.width}px` : '100%', maxWidth: '100%', height: block.height ? `${block.height}px` : 'auto', aspectRatio: block.height ? 'auto' : '16/9' }}>
            <iframe src={block.content.includes('youtube.com') ? block.content.replace('watch?v=', 'embed/') : block.content} className="w-full h-full" frameBorder="0" allowFullScreen />
          </div>
        </div>
      );

    case 'gallery':
      return block.gallery && (
        <div className={`w-full ${(block.size === 'carousel') ? 'overflow-x-auto pb-8 hide-scrollbar' : 'flex'} ${block.align === 'left' ? 'justify-start' : block.align === 'right' ? 'justify-end' : 'justify-center'} my-12`}>
          <div className={`${block.size === 'carousel' ? 'flex gap-8 min-w-max px-4' : 'grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8'}`} style={{ width: block.size === 'carousel' ? 'auto' : (block.width ? `${block.width}px` : '100%'), maxWidth: '100%' }}>
            {block.gallery.map((item: any, i: number) => {
              const url = typeof item === 'string' ? item : item.url;
              const size = typeof item === 'string' ? 'normal' : (item.size || 'normal');
              const itemType = typeof item === 'string' ? 'image' : (item.type || 'image');
              return (
                <div 
                  key={i} 
                  onClick={() => itemType === 'image' && handleGalleryClick(i)}
                  className={`overflow-hidden rounded-2xl border border-white/5 shadow-2xl group transition-all hover:scale-[1.03] duration-500 hover:shadow-accent/20 bg-white/5 cursor-pointer ${block.size === 'carousel' ? 'w-[300px] md:w-[500px] aspect-video' : size === 'wide' ? 'col-span-2 aspect-[2/1]' : size === 'tall' ? 'row-span-2 aspect-[1/2]' : size === 'big' ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}
                >
                  {itemType === 'model' ? (
                    /* @ts-ignore */
                    <model-viewer src={url} auto-rotate="true" camera-controls="true" style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }} />
                  ) : (
                    <>
                      <img src={url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="" />
                      {item.caption && <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500"><p className="text-[9px] uppercase tracking-widest font-bold text-white text-center">{item.caption}</p></div>}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'quote':
      return (
        <div className="py-24 my-16 border-y border-white/10 flex flex-col items-center text-center px-6 relative overflow-hidden bg-white/[0.02]">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50"></div>
          <div className="text-4xl md:text-6xl font-display italic font-light leading-tight mb-12 opacity-100 text-white drop-shadow-2xl">"{block.content}"</div>
          {(block.author || block.caption) && <div className="text-[10px] uppercase tracking-[6px] font-bold text-accent drop-shadow-md">— {block.author || block.caption}</div>}
        </div>
      );

    case 'separator':
      return (
        <div className="py-12 flex justify-center">
          <div className={`h-px bg-white/10 transition-all ${block.size === 'small' ? 'w-[30%]' : block.size === 'long' || block.size === 'big' ? 'w-full' : 'w-[60%]'}`} />
        </div>
      );

    case 'split':
      return (
        <div className={`flex flex-col lg:flex-row gap-16 lg:gap-24 items-center my-20 ${block.reverse ? 'lg:flex-row-reverse' : ''}`}>
          <div className="lg:w-1/2 w-full flex justify-center">
            {block.splitType === 'model' ? (
              <div className={`bg-black/20 overflow-hidden rounded-2xl relative group ${block.modelUrl ? 'border border-white/5 shadow-2xl shadow-accent/5' : ''}`} style={{ width: block.width ? `${block.width}px` : '100%', maxWidth: '100%', height: block.height ? `${block.height}px` : 'auto', aspectRatio: block.height ? 'auto' : '4/5' }}>
                {block.modelUrl && (
                  /* @ts-ignore */
                  <model-viewer src={block.modelUrl} auto-rotate={block.autoRotate !== false ? "true" : "false"} camera-controls="true" style={{ width: '100%', height: '100%', backgroundColor: 'transparent' }} />
                )}
                {block.modelUrl && <div className="absolute top-4 left-4 bg-white/5 backdrop-blur-md px-3 py-1.5 text-[8px] uppercase tracking-[2px] font-bold border border-white/10">3D View</div>}
              </div>
            ) : (
              <div 
                className={`overflow-hidden rounded-2xl cursor-pointer group ${block.imageUrl ? 'border border-white/5 shadow-2xl shadow-accent/5' : ''}`} 
                style={{ width: block.width ? `${block.width}px` : '100%', maxWidth: '100%', height: block.height ? `${block.height}px` : 'auto', aspectRatio: block.height ? 'auto' : '4/5' }}
                onClick={() => block.imageUrl && handleImageClick(block.imageUrl)}
              >
                {block.imageUrl && <img src={block.imageUrl} alt="" className="w-full h-full transition-transform duration-1000 group-hover:scale-105" style={{ objectFit: block.objectFit || 'cover' }} />}
              </div>
            )}
          </div>
          <div className="lg:w-1/2 w-full"><div className="dynamic-text-block ql-editor text-lg leading-relaxed opacity-90" dangerouslySetInnerHTML={{ __html: block.content }} /></div>
        </div>
      );

    default:
      return null;
  }
};
