import { useState, useRef, useCallback } from 'react';
import OpeningScreen from '@/sections/OpeningScreen';
import WelcomeMessage from '@/sections/WelcomeMessage';
import MainLetter from '@/sections/MainLetter';
import MemoryGallery from '@/sections/MemoryGallery';
import Timeline from '@/sections/Timeline';
import SpecialPlaylist from '@/sections/SpecialPlaylist';
import TimeCounter from '@/sections/TimeCounter';
import StarrySky from '@/sections/StarrySky';
import NaoTocaNaBeca from '@/sections/NaoTocaNaBeca';
import FinalMessage from '@/sections/FinalMessage';
import ParticleBackground from '@/components/ParticleBackground';
import AudioController from '@/components/AudioController';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const { toggle } = useBackgroundMusic();
  const mainRef = useRef<HTMLDivElement>(null);

  // handleEnter é chamado pelo botão da OpeningScreen — dentro do evento de clique
  // É AQUI que iniciamos a música, ainda dentro do gesto do utilizador
  const handleEnter = useCallback(() => {
    // Iniciar música imediatamente — ainda estamos dentro do evento de clique
    (window as any).__startBgMusic?.();
    // Só depois fazemos a transição visual
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReplay = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setHasEntered(false);
    }, 500);
  }, []);

  return (
    <div
      className="relative w-full"
      style={{
        background: '#0A0A0F',
        minHeight: '100dvh',
        maxWidth: '100vw',
        overflowX: 'hidden',
      }}
    >
      <ParticleBackground />

      {!hasEntered && <OpeningScreen onEnter={handleEnter} />}

      {hasEntered && (
        <>
          <main
            ref={mainRef}
            className="relative z-10 w-full"
            style={{ maxWidth: '100vw', overflowX: 'hidden' }}
          >
            <WelcomeMessage />
            <MainLetter />
            <MemoryGallery />
            <Timeline />
            <SpecialPlaylist />
            <TimeCounter />
            <StarrySky />
            <NaoTocaNaBeca />
            <FinalMessage onReplay={handleReplay} />
          </main>

          <AudioController />
        </>
      )}
    </div>
  );
}
