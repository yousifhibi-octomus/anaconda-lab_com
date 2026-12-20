import { useState, useRef, useEffect, useCallback } from 'react';

export const useVideoPlayer = (src: string, onEnded?: () => void) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const ytPlayerRef = useRef<any>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'main' | 'speed' | 'quality' | 'language'>('main');
  const [quality, setQuality] = useState('Auto');
  const [captionLanguage, setCaptionLanguage] = useState('English');
  const [showCC, setShowCC] = useState(false);
  const [isYTReady, setIsYTReady] = useState(false);
  const [availableTracks, setAvailableTracks] = useState<{name: string, code: string}[]>([]);

  const isYouTube = src.includes('youtube.com') || src.includes('youtu.be');
  const isVimeo = src.includes('vimeo.com');
  const isEmbed = isYouTube || isVimeo;

  // Initialize YouTube API
  useEffect(() => {
    if (isYouTube && !(window as any).YT) {
      const tag = document.createElement('script');
      tag.src = "https://www.youtube.com/iframe_api";
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      (window as any).onYouTubeIframeAPIReady = () => {
        setIsYTReady(true);
      };
    } else if (isYouTube && (window as any).YT) {
      setIsYTReady(true);
    }
  }, [isYouTube]);

  // Handle YouTube Player Creation
  useEffect(() => {
    if (isYouTube && isYTReady && iframeRef.current && !ytPlayerRef.current) {
      ytPlayerRef.current = new (window as any).YT.Player(iframeRef.current, {
        events: {
          onStateChange: (event: any) => {
            if (event.data === (window as any).YT.PlayerState.PLAYING) setPlaying(true);
            else if (event.data === (window as any).YT.PlayerState.PAUSED) setPlaying(false);
            else if (event.data === (window as any).YT.PlayerState.ENDED) {
              setPlaying(false);
              if (onEnded) onEnded();
            }
          },
          onReady: (event: any) => {
            setDuration(event.target.getDuration());
            event.target.loadModule('captions');
            setTimeout(() => {
              if (event.target.getOption) {
                const tracks = event.target.getOption('captions', 'tracklist') || [];
                const formattedTracks = tracks.map((t: any) => ({
                  name: t.displayName || t.languageName || t.languageCode,
                  code: t.languageCode
                }));
                setAvailableTracks(formattedTracks);
              }
            }, 1000);
          }
        }
      });

      const interval = setInterval(() => {
        if (ytPlayerRef.current && ytPlayerRef.current.getCurrentTime) {
          setCurrentTime(ytPlayerRef.current.getCurrentTime());
          const dur = ytPlayerRef.current.getDuration();
          if (dur > 0) setDuration(dur);
        }
      }, 500);

      return () => {
        clearInterval(interval);
        if (ytPlayerRef.current) {
          ytPlayerRef.current.destroy();
          ytPlayerRef.current = null;
        }
      };
    }
  }, [isYouTube, isYTReady, onEnded]);

  const togglePlay = useCallback(() => {
    if (isYouTube && ytPlayerRef.current) {
      if (playing) ytPlayerRef.current.pauseVideo();
      else ytPlayerRef.current.playVideo();
      setPlaying(!playing);
    } else if (videoRef.current) {
      if (playing) videoRef.current.pause();
      else videoRef.current.play();
      setPlaying(!playing);
    }
  }, [playing, isYouTube]);

  const handleTimeUpdate = () => {
    if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) setDuration(videoRef.current.duration);
  };

  const handleSeek = (time: number) => {
    setCurrentTime(time);
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.seekTo(time, true);
    } else if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const toggleMute = () => {
    const newMuted = !muted;
    setMuted(newMuted);
    if (isYouTube && ytPlayerRef.current) {
      if (newMuted) ytPlayerRef.current.mute();
      else ytPlayerRef.current.unMute();
    } else if (videoRef.current) {
      videoRef.current.muted = newMuted;
    }
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    setMuted(val === 0);
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.setVolume(val * 100);
    } else if (videoRef.current) {
      videoRef.current.volume = val;
    }
  };

  const handlePlaybackRateChange = (rate: number) => {
    setPlaybackRate(rate);
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.setPlaybackRate(rate);
    } else if (videoRef.current) {
      videoRef.current.playbackRate = rate;
    }
    setShowSettings(false);
    setSettingsTab('main');
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const skip = (seconds: number) => {
    if (isYouTube && ytPlayerRef.current) {
      ytPlayerRef.current.seekTo(ytPlayerRef.current.getCurrentTime() + seconds, true);
    } else if (videoRef.current) {
      videoRef.current.currentTime += seconds;
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (playing) setShowControls(false);
    }, 3000);
  };

  useEffect(() => {
    const handleFullscreenChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    setPlaying(false);
    setCurrentTime(0);
    setPlaybackRate(1);
    if (videoRef.current) videoRef.current.playbackRate = 1;
    if (ytPlayerRef.current) ytPlayerRef.current.setPlaybackRate(1);
    setAvailableTracks([]);
  }, [src]);

  const updateYTCaptions = (enabled: boolean, langName: string) => {
    if (isYouTube && ytPlayerRef.current) {
      if (enabled) {
        const track = availableTracks.find(t => t.name === langName);
        if (!track) return;
        ytPlayerRef.current.loadModule('captions');
        setTimeout(() => {
          try {
            ytPlayerRef.current.setOption('captions', 'track', { languageCode: track.code });
          } catch (e) {
            ytPlayerRef.current.setOption('captions', 'track', { languageCode: track.code });
          }
        }, 600);
      } else {
        ytPlayerRef.current.unloadModule('captions');
      }
    }
  };

  const toggleCC = () => {
    const newState = !showCC;
    setShowCC(newState);
    updateYTCaptions(newState, captionLanguage);
  };

  const handleLanguageChange = (lang: string) => {
    setCaptionLanguage(lang);
    setShowCC(true);
    updateYTCaptions(true, lang);
    setShowSettings(false);
    setSettingsTab('main');
  };

  return {
    refs: { videoRef, containerRef, iframeRef },
    state: {
      playing, currentTime, duration, volume, muted, playbackRate,
      showControls, isFullscreen, showSettings, settingsTab, quality,
      captionLanguage, showCC, isEmbed, availableTracks, isYouTube, isVimeo, src
    },
    actions: {
      setPlaying, togglePlay, handleTimeUpdate, handleLoadedMetadata,
      handleSeek, toggleMute, handleVolumeChange, handlePlaybackRateChange,
      toggleFullscreen, skip, handleMouseMove, toggleCC, handleLanguageChange,
      setShowSettings, setSettingsTab, setQuality, setShowControls, setShowCC,
      updateYTCaptions
    }
  };
};
