import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

interface BackgroundMusicContextType {
  isPlaying: boolean;
  toggle: () => void;
  pause: () => void;
  resume: () => void;
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null);

// URL com encoding correto para "música de fundo.mp3"
const BG_MUSIC_URL = '/assets/music/m%C3%BAsica%20de%20fundo.mp3';

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const userWantsPlay = useRef(false);
  const pauseCount = useRef(0);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      const audio = new Audio(BG_MUSIC_URL);
      audio.loop = true;
      audio.volume = 0.35;
      audio.preload = 'auto';
      audioRef.current = audio;

      // Log para debug
      audio.addEventListener('canplaythrough', () => {
        console.log('[BG Music] Pronto para tocar');
      });
      audio.addEventListener('error', (e) => {
        console.error('[BG Music] Erro ao carregar:', e);
      });
    }
    return audioRef.current;
  }, []);

  const applyState = useCallback(() => {
    const audio = getAudio();
    if (userWantsPlay.current && pauseCount.current === 0) {
      const p = audio.play();
      if (p !== undefined) {
        p.then(() => setIsPlaying(true)).catch((err) => {
          console.warn('[BG Music] play() bloqueado:', err);
          setIsPlaying(false);
        });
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
    // Pré-carrega o audio imediatamente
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

  // Cleanup ao desmontar
  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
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
