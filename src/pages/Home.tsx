import { useState, useRef, useCallback } from 'react';
import OpeningScreen from '@/sections/OpeningScreen';
import WelcomeMessage from '@/sections/WelcomeMessage';
import MainLetter from '@/sections/MainLetter';
import MemoryGallery from '@/sections/MemoryGallery';
import Timeline from '@/sections/Timeline';
// import MiniGame from '@/sections/MiniGame';
// import MemoryTree from '@/sections/MemoryTree';
// import MemoryGarden from '@/sections/MemoryGarden';
import SpecialPlaylist from '@/sections/SpecialPlaylist';
// import SurpriseVideo from '@/sections/SurpriseVideo';
import TimeCounter from '@/sections/TimeCounter';
import StarrySky from '@/sections/StarrySky';
// import NaoTocaNaBeca from '@/sections/NaoTocaNaBeca';
// import ConfettiCelebration from '@/sections/ConfettiCelebration';
import FinalMessage from '@/sections/FinalMessage';
import ParticleBackground from '@/components/ParticleBackground';
import AudioController from '@/components/AudioController';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);
  const { } = useBackgroundMusic();
  const mainRef = useRef<HTMLDivElement>(null);

  const handleEnter = useCallback(() => {
    setHasEntered(true);
    (window as any).__startBgMusic?.();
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
            {/* MiniGame desativado */}
            {/* MemoryTree desativado */}
            {/* MemoryGarden desativado */}
            <SpecialPlaylist />
            {/* SurpriseVideo desativado */}
            <TimeCounter />
            <StarrySky />
            {/* NaoTocaNaBeca desativado */}
            {/* ConfettiCelebration desativado */}
            <FinalMessage onReplay={handleReplay} />
          </main>

          <AudioController />
        </>
      )}
    </div>
  );
}
