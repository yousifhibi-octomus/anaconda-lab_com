import React from 'react';
import { RotateCcw, Captions, ChevronRight, Clock, Monitor, Check } from 'lucide-react';

export const VideoSettings = ({ state, actions }: any) => {
  return (
    <div className="absolute bottom-full right-0 mb-4 w-64 bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl animate-in fade-in slide-in-from-bottom-2 max-h-[350px] overflow-y-auto custom-scrollbar">
      {state.settingsTab === 'main' && (
        <div className="space-y-1">
          <button onClick={() => actions.setSettingsTab('language')} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
            <div className="flex items-center gap-3"><Captions size={16} className="text-white/40" /><span>Captions</span></div>
            <div className="flex items-center gap-2 text-accent font-bold">{state.showCC ? state.captionLanguage : 'Off'}<ChevronRight size={14} /></div>
          </button>
          <button onClick={() => actions.setSettingsTab('speed')} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
            <div className="flex items-center gap-3"><Clock size={16} className="text-white/40" /><span>Playback Speed</span></div>
            <div className="flex items-center gap-2 text-accent font-bold">{state.playbackRate === 1 ? 'Normal' : `${state.playbackRate}x`}<ChevronRight size={14} /></div>
          </button>
          <button onClick={() => actions.setSettingsTab('quality')} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
            <div className="flex items-center gap-3"><Monitor size={16} className="text-white/40" /><span>Quality</span></div>
            <div className="flex items-center gap-2 text-accent font-bold">{state.quality}<ChevronRight size={14} /></div>
          </button>
        </div>
      )}
      {state.settingsTab === 'language' && (
        <div className="space-y-1">
          <div className="p-2 border-b border-white/5 mb-1 flex items-center gap-2"><button onClick={() => actions.setSettingsTab('main')} className="p-1 hover:bg-white/10 rounded"><RotateCcw size={12} className="transform -rotate-90" /></button><span className="text-[10px] uppercase font-bold tracking-widest opacity-50">Captions Language</span></div>
          {state.availableTracks.length > 0 ? (
            state.availableTracks.map((lang: any) => (
              <button key={lang.code} onClick={() => actions.handleLanguageChange(lang.name)} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
                <span>{lang.name}</span>
                {state.showCC && state.captionLanguage === lang.name && <Check size={16} className="text-accent" />}
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-white/40 text-[11px] uppercase tracking-widest">No captions available</div>
          )}
          <button onClick={() => { actions.setShowCC(false); actions.updateYTCaptions(false, ''); actions.setShowSettings(false); actions.setSettingsTab('main'); }} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors border-t border-white/5 mt-1">
            <span className="text-white/40">Turn Off</span>
            {!state.showCC && <Check size={16} className="text-accent" />}
          </button>
        </div>
      )}
      {state.settingsTab === 'speed' && (
        <div className="space-y-1">
          <div className="p-2 border-b border-white/5 mb-1 flex items-center gap-2"><button onClick={() => actions.setSettingsTab('main')} className="p-1 hover:bg-white/10 rounded"><RotateCcw size={12} className="transform -rotate-90" /></button><span className="text-[10px] uppercase font-bold tracking-widest opacity-50">Playback Speed</span></div>
          {[0.5, 0.75, 1, 1.25, 1.5, 2].map((rate) => (
            <button key={rate} onClick={() => actions.handlePlaybackRateChange(rate)} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
              <span>{rate === 1 ? 'Normal' : `${rate}x`}</span>
              {state.playbackRate === rate && <Check size={16} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
      {state.settingsTab === 'quality' && (
        <div className="space-y-1">
          <div className="p-2 border-b border-white/5 mb-1 flex items-center gap-2"><button onClick={() => actions.setSettingsTab('main')} className="p-1 hover:bg-white/10 rounded"><RotateCcw size={12} className="transform -rotate-90" /></button><span className="text-[10px] uppercase font-bold tracking-widest opacity-50">Video Quality</span></div>
          {['Auto', '1080p', '720p', '480p'].map((q) => (
            <button key={q} onClick={() => { actions.setQuality(q); actions.setShowSettings(false); actions.setSettingsTab('main'); }} className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-white/5 text-sm transition-colors">
              <span>{q}</span>
              {state.quality === q && <Check size={16} className="text-accent" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoSettings;
