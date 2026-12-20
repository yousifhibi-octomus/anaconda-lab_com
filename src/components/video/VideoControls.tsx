import React from 'react';
import { Play, Pause, Volume2, VolumeX, Settings, Maximize, Minimize, RotateCcw, Captions } from 'lucide-react';
import VideoSettings from './VideoSettings';

export const formatTime = (time: number) => {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
};

export const VideoControls = ({ state, actions }: any) => {
  return (
    <div className="space-y-4 md:space-y-6 pointer-events-auto" onClick={(e) => e.stopPropagation()}>
      <div className="relative group/progress h-1.5 md:h-2 flex items-center">
        <input type="range" min="0" max={state.duration || 100} value={state.currentTime} onChange={(e) => actions.handleSeek(parseFloat(e.target.value))} className="absolute inset-0 w-full opacity-0 cursor-pointer z-10" />
        <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden relative">
          <div className="absolute left-0 top-0 h-full bg-accent transition-all duration-100 ease-linear" style={{ width: `${(state.currentTime / (state.duration || 1)) * 100}%` }} />
        </div>
        <div className="absolute h-3 w-3 bg-white border-2 border-accent rounded-full opacity-0 group-hover/progress:opacity-100 transition-opacity" style={{ left: `calc(${(state.currentTime / (state.duration || 1)) * 100}% - 6px)` }} />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 md:gap-8">
          <button onClick={actions.togglePlay} className="text-white hover:text-accent transition-colors">
            {state.playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          <div className="flex items-center gap-3 group/volume">
            <button onClick={actions.toggleMute} className="text-white/70 hover:text-white">{state.muted || state.volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
            <div className="w-0 overflow-hidden group-hover/volume:w-24 transition-all duration-300 flex items-center">
              <input type="range" min="0" max="1" step="0.01" value={state.muted ? 0 : state.volume} onChange={(e) => actions.handleVolumeChange(parseFloat(e.target.value))} className="w-20 h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-accent" />
            </div>
          </div>
          <div className="text-[11px] font-bold tracking-widest text-white/70 tabular-nums">{formatTime(state.currentTime)} <span className="text-white/20 mx-1">/</span> {formatTime(state.duration)}</div>
        </div>

        <div className="flex items-center gap-4 md:gap-6">
          <button onClick={() => actions.toggleCC()} className={`p-1.5 rounded transition-all ${state.showCC ? 'text-accent bg-accent/10' : 'text-white/60 hover:text-white'}`}><Captions size={20} /></button>
          <div className="relative">
            <button onClick={() => actions.setShowSettings(!state.showSettings)} className={`text-white/60 hover:text-white transition-all transform ${state.showSettings ? 'rotate-90 text-accent' : ''}`}><Settings size={20} /></button>
            {state.showSettings && <VideoSettings state={state} actions={actions} />}
          </div>
          <button onClick={actions.toggleFullscreen} className="text-white/60 hover:text-white transition-colors">{state.isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}</button>
        </div>
      </div>
    </div>
  );
};

export default VideoControls;
