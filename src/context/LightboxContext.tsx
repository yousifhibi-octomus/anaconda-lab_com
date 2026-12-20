import React, { createContext, useContext, useState } from 'react';

interface LightboxImage {
  url: string;
  description?: string;
}

interface LightboxContextType {
  openLightbox: (index: number, images: LightboxImage[]) => void;
  closeLightbox: () => void;
}

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

export const LightboxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [images, setImages] = useState<LightboxImage[]>([]);

  const openLightbox = (index: number, imgs: LightboxImage[]) => {
    setImages(imgs);
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => setIsOpen(false);

  const prev = () => setCurrentIndex((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrentIndex((c) => (c + 1) % images.length);

  return (
    <LightboxContext.Provider value={{ openLightbox, closeLightbox }}>
      {children}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-black/95 backdrop-blur-xl transition-all duration-500 animate-in fade-in select-none"
          onClick={closeLightbox}
        >
          {images.length > 0 ? (
            <>
              {/* Close Button */}
              <button 
                className="absolute top-10 right-10 text-white/50 hover:text-white transition-all z-[10001] p-4 hover:rotate-90"
                onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>

              {/* Navigation Arrows */}
              <button 
                className="absolute left-6 md:left-10 text-white/30 hover:text-white transition-all hover:scale-110 z-[10001] p-4"
                onClick={(e) => { e.stopPropagation(); prev(); }}
              >
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>

              <button 
                className="absolute right-6 md:right-10 text-white/30 hover:text-white transition-all hover:scale-110 z-[10001] p-4"
                onClick={(e) => { e.stopPropagation(); next(); }}
              >
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>

              {/* Main Content Area */}
              <div 
                className="flex w-full h-full max-w-[85vw] max-h-[85vh] items-center justify-center p-12 md:p-20"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Image Container */}
                <div className="flex-1 h-full w-full flex items-center justify-center relative overflow-hidden">
                  <img 
                    src={images[currentIndex]?.url} 
                    alt="" 
                    className="max-w-full max-h-full object-contain shadow-2xl transition-all duration-700 ease-out animate-in zoom-in-95 duration-500"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="text-white text-xl uppercase tracking-widest opacity-20">Gallery Empty</div>
          )}
        </div>
      )}
    </LightboxContext.Provider>
  );
};

export const useLightbox = () => {
  const context = useContext(LightboxContext);
  if (!context) throw new Error('useLightbox must be used within a LightboxProvider');
  return context;
};
