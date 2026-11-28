import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

// ATENÇÃO: Os nomes dos ficheiros aqui têm de ser EXATAMENTE iguais aos do repositório.
// O browser faz o encoding automaticamente — não usar %XX manualmente.
const PLAYLIST = [
  {
    src: '/assets/music/música de fundo (1).mp3',
    title: 'Música de Fundo',
  },
  {
    src: '/assets/music/NÃO_TOCA_NA_BECA_-_Adjacente_Work_é_Work(256k).mp3',
    title: 'Não Toca na Beca',
  },
  {
    src: '/assets/music/To_Ir_Mbora_-_Otawaza_Ft_Gumastó(256k).mp3',
    title: 'Tô Ir Mbora — Otawaza Ft Gumastó',
  },
  {
    src: '/assets/music/A Tua Assinatura.mp3',
    title: 'A Tua Assinatura',
  },
  {
    src: '/assets/music/A Tua Assinatura (1).mp3',
    title: 'A Tua Assinatura (versão 2)',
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
  const pauseRequested = useRef(false);

  const getOrCreateAudio = useCallback((): HTMLAudioElement => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = 0.2;
      audioRef.current.preload = 'auto';
    }
    return audioRef.current;
  }, []);

  const loadTrack = useCallback((index: number) => {
    const audio = getOrCreateAudio();
    audio.pause();
    audio.src = PLAYLIST[index].src;
    audio.load();
    audio.volume = 0.2;
  }, [getOrCreateAudio]);

  const playAudio = useCallback((): Promise<void> => {
    const audio = audioRef.current;
    if (!audio) return Promise.resolve();
    return audio.play().then(() => {
      setIsPlaying(true);
    }).catch((err) => {
      console.warn('[Music] play() bloqueado pelo browser:', err);
      setIsPlaying(false);
    });
  }, []);

  const pauseAudio = useCallback(() => {
    audioRef.current?.pause();
    setIsPlaying(false);
  }, []);

  const advanceTrack = useCallback(() => {
    setCurrentIndex(prev => {
      const nextIndex = (prev + 1) % PLAYLIST.length;
      loadTrack(nextIndex);
      if (userWantsPlay.current && !pauseRequested.current) {
        audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
      }
      return nextIndex;
    });
  }, [loadTrack]);

  useEffect(() => {
    loadTrack(0);
    const audio = audioRef.current!;
    audio.addEventListener('ended', advanceTrack);
    return () => {
      audio.removeEventListener('ended', advanceTrack);
      audio.pause();
    };
  }, [loadTrack, advanceTrack]);

  const next = useCallback(() => {
    advanceTrack();
  }, [advanceTrack]);

  const toggle = useCallback(() => {
    if (userWantsPlay.current) {
      userWantsPlay.current = false;
      pauseAudio();
    } else {
      userWantsPlay.current = true;
      if (!pauseRequested.current) playAudio();
    }
  }, [playAudio, pauseAudio]);

  const pause = useCallback(() => {
    pauseRequested.current = true;
    pauseAudio();
  }, [pauseAudio]);

  const resume = useCallback(() => {
    pauseRequested.current = false;
    if (userWantsPlay.current) playAudio();
  }, [playAudio]);

  const startOnFirstInteraction = useCallback(() => {
    if (!userWantsPlay.current) {
      userWantsPlay.current = true;
      if (!pauseRequested.current) playAudio();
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
