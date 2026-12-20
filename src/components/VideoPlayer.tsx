import React, { useState, useEffect, useCallback } from 'react';
import { Play, RotateCcw, Monitor } from 'lucide-react';
import { useVideoPlayer } from '../hooks/useVideoPlayer';
import VideoControls from './video/VideoControls';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  title?: string;
  onEnded?: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, poster, title, onEnded }) => {
  const { refs, state, actions } = useVideoPlayer(src, onEnded);

  const getEmbedUrl = useCallback((url: string) => {
    const langCode = state.availableTracks.find((t: any) => t.name === state.captionLanguage)?.code || 'en';
    
    if (url.includes('youtube.com/watch?v=')) {
      const vid = url.split('v=')[1].split('&')[0];
      return `https://www.youtube.com/embed/${vid}?enablejsapi=1&rel=0&modestbranding=1&controls=0&showinfo=0&autoplay=0&cc_load_policy=1&cc_lang_pref=${langCode}&hl=${langCode}&tlang=${langCode}`;
    }
    if (url.includes('youtu.be/')) {
      const vid = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${vid}?enablejsapi=1&rel=0&modestbranding=1&controls=0&showinfo=0&autoplay=0&cc_load_policy=1&cc_lang_pref=${langCode}&hl=${langCode}&tlang=${langCode}`;
    }
    if (url.includes('vimeo.com/')) {
      const vid = url.split('vimeo.com/')[1].split('?')[0];
      return `https://player.vimeo.com/video/${vid}?badge=0&autopause=0&player_id=0&app_id=58479`;
    }
    return url;
  }, [state.captionLanguage, state.availableTracks]);

  const [currentEmbedUrl, setCurrentEmbedUrl] = useState(getEmbedUrl(src));

  useEffect(() => {
    setCurrentEmbedUrl(getEmbedUrl(src));
  }, [src, state.captionLanguage, getEmbedUrl]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space') { e.preventDefault(); actions.togglePlay(); }
      else if (e.code === 'ArrowRight') actions.skip(5);
      else if (e.code === 'ArrowLeft') actions.skip(-5);
      else if (e.code === 'KeyF') actions.toggleFullscreen();
      else if (e.code === 'KeyM') actions.toggleMute();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [actions]);

  return (
    <div ref={refs.containerRef} className={`w-full h-full bg-black relative overflow-hidden group select-none font-main ${state.isFullscreen ? 'fixed inset-0 z-[9999]' : ''}`} onMouseMove={actions.handleMouseMove} onMouseLeave={() => state.playing && actions.setShowControls(false)}>
      {state.isEmbed ? (
        <div className="w-full h-full">
          <iframe ref={refs.iframeRef} src={currentEmbedUrl} className="w-full h-full pointer-events-auto" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen title={title} />
          <div className="absolute inset-0 z-10 cursor-pointer" onClick={actions.togglePlay} />
        </div>
      ) : (
        <video ref={refs.videoRef} src={src} poster={poster} className="w-full h-full object-contain cursor-pointer" onTimeUpdate={actions.handleTimeUpdate} onLoadedMetadata={actions.handleLoadedMetadata} onEnded={() => { actions.setPlaying(false); if (onEnded) onEnded(); }} onClick={actions.togglePlay} playsInline />
      )}

      {state.showCC && (
        <div className="absolute top-6 right-6 z-30 pointer-events-none animate-in fade-in zoom-in duration-300">
          <div className="bg-accent/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-accent/30 flex items-center gap-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-accent">CC {state.captionLanguage} Active</span>
          </div>
        </div>
      )}

      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 transition-opacity duration-500 flex flex-col justify-between p-4 md:p-8 z-20 pointer-events-none ${state.showControls ? 'opacity-100' : 'opacity-0 cursor-none'}`}>
        <div className="flex items-center justify-between pointer-events-auto">
          <div className="flex flex-col gap-1">
            <h3 className="text-white font-bold text-sm md:text-lg tracking-tight line-clamp-1">{title}</h3>
            <div className="flex items-center gap-3">
               <span className="text-[10px] text-accent font-bold uppercase tracking-widest flex items-center gap-1">
                 <Monitor size={10} /> {state.isYouTube ? 'YouTube Lab' : state.isVimeo ? 'Vimeo Lab' : 'Live Technical Lab'}
               </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button onClick={(e) => { e.stopPropagation(); actions.skip(-10); }} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white"><RotateCcw size={20} /></button>
             <button onClick={(e) => { e.stopPropagation(); actions.skip(10); }} className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white transform scale-x-[-1]"><RotateCcw size={20} /></button>
          </div>
        </div>

        {!state.playing && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-accent rounded-full flex items-center justify-center text-black shadow-2xl hover:scale-110 transition-transform pointer-events-none">
            <Play size={32} fill="currentColor" />
          </div>
        )}

        <VideoControls state={state} actions={actions} />
      </div>
    </div>
  );
};

export default VideoPlayer;
