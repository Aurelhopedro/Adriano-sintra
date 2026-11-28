import { Volume2, VolumeX, SkipForward } from 'lucide-react';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

export default function AudioController() {
  const { isPlaying, toggle, next, currentTitle } = useBackgroundMusic();

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-4 py-3 rounded-full transition-all duration-300"
      style={{
        background: isPlaying
          ? 'rgba(212, 168, 83, 0.25)'
          : 'rgba(212, 168, 83, 0.1)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(212, 168, 83, 0.5)',
        boxShadow: isPlaying ? '0 0 20px rgba(212,168,83,0.3)' : 'none',
      }}
    >
      {/* Botão play/pause */}
      <button
        onClick={toggle}
        className="flex items-center gap-2 hover:scale-110 transition-transform duration-200"
        aria-label={isPlaying ? 'Silenciar música' : 'Tocar música'}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-5 h-5 text-[#D4A853] animate-pulse" />
            <span className="text-xs font-body text-[#D4A853] max-w-[120px] truncate">
              {currentTitle}
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-5 h-5 text-[#8A8498]" />
            <span className="text-xs font-body text-[#8A8498]">Tocar música</span>
          </>
        )}
      </button>

      {/* Botão próxima faixa (só visível quando está a tocar) */}
      {isPlaying && (
        <button
          onClick={next}
          className="hover:scale-110 transition-transform duration-200 ml-1"
          aria-label="Próxima música"
        >
          <SkipForward className="w-4 h-4 text-[#D4A853]" />
        </button>
      )}
    </div>
  );
}
