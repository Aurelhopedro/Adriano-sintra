import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { galeriaEstrelas } from '@/data/media';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

const SEGUNDOS_POR_FOTO = 7;
// Nome real do ficheiro no repositório
const MUSICA_SRC = '/assets/music/N%C3%83O_TOCA_NA_BECA_-_Adjacente_Work_%C3%A9_Work(256k).mp3';

const TRANSICOES = [
  { nome: 'photo-zoom-in', brilho: true },
  { nome: 'photo-zoom-out', brilho: false },
  { nome: 'photo-slide-left', brilho: false },
  { nome: 'photo-rotate-fade', brilho: true },
  { nome: 'photo-slide-right', brilho: false },
  { nome: 'photo-blur-drift', brilho: false },
];

export default function NaoTocaNaBeca() {
  const [isOpen, setIsOpen] = useState(false);
  const [indiceAtual, setIndiceAtual] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { pause: pauseBg, resume: resumeBg } = useBackgroundMusic();

  // Pré-carrega o áudio ao montar
  useEffect(() => {
    const audio = new Audio();
    audio.src = MUSICA_SRC;
    audio.loop = true;
    audio.preload = 'auto';
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Avança a foto ou fecha ao chegar na última
  useEffect(() => {
    if (!isOpen) return;
    timerRef.current = setTimeout(() => {
      if (indiceAtual + 1 < galeriaEstrelas.length) {
        setIndiceAtual(indiceAtual + 1);
      } else {
        fechar();
      }
    }, SEGUNDOS_POR_FOTO * 1000);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, indiceAtual]);

  // Controla a música da beca
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isOpen) {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {});
      }
    } else {
      audio.pause();
      audio.currentTime = 0;
    }
  }, [isOpen]);

  const abrir = () => {
    setIndiceAtual(0);
    setIsOpen(true);
    pauseBg();
  };

  const fechar = () => {
    setIsOpen(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    resumeBg();
  };

  const transicaoAtual = TRANSICOES[indiceAtual % TRANSICOES.length];

  return (
    <section
      className="w-full py-16 px-6 flex items-center justify-center"
      style={{ background: '#0A0A0F' }}
    >
      <button
        onClick={abrir}
        className="font-display text-2xl md:text-3xl font-medium tracking-wide text-[#D4A853] hover:text-[#E8C878] transition-colors border border-[#D4A853]/40 rounded-full px-8 py-4 hover:border-[#D4A853]"
      >
        Não Toca na Beca
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0A0A0F]/95 backdrop-blur-sm overflow-hidden">
          <button
            onClick={fechar}
            className="absolute top-6 right-6 text-[#D4A853] hover:text-[#E8C878] transition-colors z-10"
          >
            <X className="w-8 h-8" />
          </button>

          <div
            key={indiceAtual}
            className="relative max-w-[92vw] max-h-[85vh] overflow-hidden rounded-lg"
            style={{
              animation: `${transicaoAtual.nome} ${SEGUNDOS_POR_FOTO}s ease-out forwards`,
              boxShadow: '0 0 60px rgba(212, 168, 83, 0.15)',
            }}
          >
            <img
              src={galeriaEstrelas[indiceAtual]}
              alt={`Foto ${indiceAtual + 1} de ${galeriaEstrelas.length}`}
              className="max-w-[92vw] max-h-[85vh] object-contain block"
            />
            {transicaoAtual.brilho && (
              <span
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(100deg, transparent 40%, rgba(232,200,120,0.35) 50%, transparent 60%)',
                  animation: `photo-shine ${SEGUNDOS_POR_FOTO}s ease-out forwards`,
                }}
              />
            )}
          </div>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#E8E2D8] font-body text-sm opacity-70">
            {indiceAtual + 1} / {galeriaEstrelas.length}
          </div>
        </div>
      )}
    </section>
  );
}
