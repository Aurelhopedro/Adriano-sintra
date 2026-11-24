import { Volume2, VolumeX } from 'lucide-react';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

export default function AudioController() {
  const { isPlaying, toggle } = useBackgroundMusic();

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-[100] w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
      style={{
        background: 'rgba(212, 168, 83, 0.15)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(212, 168, 83, 0.3)',
      }}
      aria-label={isPlaying ? 'Silenciar música' : 'Tocar música'}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-[#D4A853] animate-pulse" />
      ) : (
        <VolumeX className="w-5 h-5 text-[#8A8498]" />
      )}
    </button>
  );
}
