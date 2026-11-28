import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

interface BackgroundMusicContextType {
  isPlaying: boolean;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null);

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userWantsPlay = useRef(false);
  const pauseCount = useRef(0);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio();
      // Usa o ficheiro real que existe no repositório
      audio.src = '/assets/music/m%C3%BAsica%20de%20fundo.mp3';
      audio.loop = true;
      audio.volume = 0.3;
      audio.preload = 'auto';
      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const applyState = useCallback(() => {
    const audio = getAudio();
    if (userWantsPlay.current && pauseCount.current === 0) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [getAudio]);

  const toggle = useCallback(() => {
    userWantsPlay.current = !userWantsPlay.current;
    applyState();
  }, [applyState]);

  const pause = useCallback(() => {
    pauseCount.current += 1;
    applyState();
  }, [applyState]);

  const resume = useCallback(() => {
    pauseCount.current = Math.max(0, pauseCount.current - 1);
    applyState();
  }, [applyState]);

  const startOnFirstInteraction = useCallback(() => {
    if (!userWantsPlay.current) {
      userWantsPlay.current = true;
      applyState();
    }
  }, [applyState]);

  useEffect(() => {
    (window as any).__startBgMusic = startOnFirstInteraction;
    return () => { delete (window as any).__startBgMusic; };
  }, [startOnFirstInteraction]);

  return (
    <BackgroundMusicContext.Provider value={{ isPlaying, toggle, resume, pause }}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) throw new Error('useBackgroundMusic deve ser usado dentro de BackgroundMusicProvider');
  return ctx;
}
