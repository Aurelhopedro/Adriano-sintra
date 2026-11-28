import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

const PLAYLIST = [
  {
    src: '/assets/music/m%C3%BAsica%20de%20fundo%20(1).mp3',
    title: 'Música de Fundo',
  },
  {
    src: '/assets/music/N%C3%83O_TOCA_NA_BECA_-_Adjacente_Work_%C3%A9_Work(256k).mp3',
    title: 'Não Toca na Beca',
  },
];

interface BackgroundMusicContextType {
  isPlaying: boolean;
  currentTitle: string;
  currentIndex: number;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
  next: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null);

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const userWantsPlay = useRef(false);
  const pauseCount = useRef(false);

  const loadTrack = useCallback((index: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = PLAYLIST[index].src;
      audioRef.current.load();
    } else {
      audioRef.current = new Audio(PLAYLIST[index].src);
      audioRef.current.volume = 0.2;
    }
    audioRef.current!.volume = 0.2;
  }, []);

  const playAudio = useCallback(() => {
    audioRef.current?.play().catch(() => {});
    setIsPlaying(true);
  }, []);

  const pauseAudio = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  // Avança para próxima faixa
  const next = useCallback(() => {
    setCurrentIndex(prev => {
      const nextIndex = (prev + 1) % PLAYLIST.length;
      loadTrack(nextIndex);
      if (userWantsPlay.current && !pauseCount.current) {
        audioRef.current?.play().catch(() => {});
        setIsPlaying(true);
      }
      return nextIndex;
    });
  }, [loadTrack]);

  // Inicializa faixa e listener de fim
  useEffect(() => {
    loadTrack(0);
    const handleEnded = () => {
      setCurrentIndex(prev => {
        const nextIndex = (prev + 1) % PLAYLIST.length;
        loadTrack(nextIndex);
        if (userWantsPlay.current && !pauseCount.current) {
          audioRef.current?.play().catch(() => {});
          setIsPlaying(true);
        }
        return nextIndex;
      });
    };
    audioRef.current?.addEventListener('ended', handleEnded);
    return () => {
      audioRef.current?.removeEventListener('ended', handleEnded);
      audioRef.current?.pause();
    };
  }, [loadTrack]);

  const toggle = useCallback(() => {
    if (userWantsPlay.current) {
      userWantsPlay.current = false;
      pauseAudio();
    } else {
      userWantsPlay.current = true;
      if (!pauseCount.current) playAudio();
    }
  }, [playAudio, pauseAudio]);

  const pause = useCallback(() => {
    pauseCount.current = true;
    pauseAudio();
  }, [pauseAudio]);

  const resume = useCallback(() => {
    pauseCount.current = false;
    if (userWantsPlay.current) playAudio();
  }, [playAudio]);

  const startOnFirstInteraction = useCallback(() => {
    if (!userWantsPlay.current) {
      userWantsPlay.current = true;
      if (!pauseCount.current) playAudio();
    }
  }, [playAudio]);

  useEffect(() => {
    (window as any).__startBgMusic = startOnFirstInteraction;
    return () => { delete (window as any).__startBgMusic; };
  }, [startOnFirstInteraction]);

  return (
    <BackgroundMusicContext.Provider value={{
      isPlaying,
      currentTitle: PLAYLIST[currentIndex].title,
      currentIndex,
      toggle,
      pause,
      resume,
      next,
    }}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  const ctx = useContext(BackgroundMusicContext);
  if (!ctx) throw new Error('useBackgroundMusic deve ser usado dentro de BackgroundMusicProvider');
  return ctx;
}
