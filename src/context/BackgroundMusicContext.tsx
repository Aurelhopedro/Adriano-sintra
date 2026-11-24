import { createContext, useContext, useRef, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';

interface BackgroundMusicContextType {
  isPlaying: boolean;
  toggle: () => void;
  pause: () => void;   // chamado por playlist/vídeo quando começam a tocar
  resume: () => void;  // chamado por playlist/vídeo quando param
}

const BackgroundMusicContext = createContext<BackgroundMusicContextType | null>(null);

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Controla se o utilizador quer que a música toque (intenção)
  const userWantsPlay = useRef(false);
  // Quantas fontes externas estão a pedir pausa
  const pauseCount = useRef(0);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/music/m%C3%BAsica%20de%20fundo.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.2;
    }
    return audioRef.current;
  }, []);

  // Toca efectivamente se o utilizador quer E nenhuma fonte pediu pausa
  const applyState = useCallback(() => {
    const audio = getAudio();
    if (userWantsPlay.current && pauseCount.current === 0) {
      audio.play().catch(() => {});
      setIsPlaying(true);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [getAudio]);

  const toggle = useCallback(() => {
    userWantsPlay.current = !userWantsPlay.current;
    applyState();
  }, [applyState]);

  // Chamado quando playlist ou vídeo começam a tocar
  const pause = useCallback(() => {
    pauseCount.current += 1;
    applyState();
  }, [applyState]);

  // Chamado quando playlist ou vídeo param/terminam
  const resume = useCallback(() => {
    pauseCount.current = Math.max(0, pauseCount.current - 1);
    applyState();
  }, [applyState]);

  // Iniciar com intenção de tocar assim que o utilizador interagir
  const startOnFirstInteraction = useCallback(() => {
    if (!userWantsPlay.current) {
      userWantsPlay.current = true;
      applyState();
    }
  }, [applyState]);

  useEffect(() => {
    // Expõe função global para o Home.tsx chamar no onEnter
    (window as any).__startBgMusic = startOnFirstInteraction;
    return () => { delete (window as any).__startBgMusic; };
  }, [startOnFirstInteraction]);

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
