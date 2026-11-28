import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

interface BackgroundMusicContextType {
  isPlaying: boolean;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null);

// Ficheiros de música disponíveis no repositório
const PLAYLIST = [
  '/assets/music/m%C3%BAsica%20de%20fundo.mp3',
  '/assets/music/N%C3%83O_TOCA_NA_BECA_-_Adjacente_Work_%C3%A9_Work(256k).mp3',
];

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userWantsPlay = useRef(false);
  const pauseCount = useRef(0);
  const currentIndex = useRef(0);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(PLAYLIST[currentIndex.current]);
      audio.loop = false;
      audio.volume = 0.35;
      audio.preload = 'auto';

      // Avança para a próxima música quando acabar
      audio.addEventListener('ended', () => {
        currentIndex.current = (currentIndex.current + 1) % PLAYLIST.length;
        audio.src = PLAYLIST[currentIndex.current];
        audio.load();
        if (userWantsPlay.current && pauseCount.current === 0) {
          audio.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
        }
      });

      audioRef.current = audio;
    }
    return audioRef.current;
  }, []);

  const applyState = useCallback(() => {
    const audio = getAudio();
    if (userWantsPlay.current && pauseCount.current === 0) {
      const p = audio.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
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
    const audio = getAudio();
    audio.load();
    if (!userWantsPlay.current) {
      userWantsPlay.current = true;
      applyState();
    }
  }, [applyState, getAudio]);

  useEffect(() => {
    (window as any).__startBgMusic = startOnFirstInteraction;
    return () => { delete (window as any).__startBgMusic; };
  }, [startOnFirstInteraction]);

  useEffect(() => {
    return () => { audioRef.current?.pause(); };
  }, []);

  return (
    <BackgroundMusicContext.Provider value={{ isPlaying, toggle, pause, resume }}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) throw new Error('useBackgroundMusic deve ser usado dentro de BackgroundMusicProvider');
  return ctx;
}
