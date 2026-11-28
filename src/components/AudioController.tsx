import { Volume2, VolumeX } from 'lucide-react';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

export default function AudioController() {
  const { isPlaying, toggle } = useBackgroundMusic();

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-full transition-all duration-300 hover:scale-110"
      style={{
        background: isPlaying
          ? 'rgba(212, 168, 83, 0.25)'
          : 'rgba(212, 168, 83, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(212, 168, 83, 0.5)',
        boxShadow: isPlaying ? '0 0 20px rgba(212,168,83,0.3)' : 'none',
      }}
      aria-label={isPlaying ? 'Silenciar música' : 'Tocar música'}
    >
      {isPlaying ? (
        <>
          <Volume2 className="w-5 h-5 text-[#D4A853] animate-pulse" />
          <span className="text-xs font-body text-[#D4A853]">A tocar</span>
        </>
      ) : (
        <>
          <VolumeX className="w-5 h-5 text-[#8A8498]" />
          <span className="text-xs font-body text-[#8A8498]">Tocar música</span>
        </>
      )}
    </button>
  );
}
