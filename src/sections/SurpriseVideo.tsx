import { useRef, useState, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X, Maximize2 } from 'lucide-react';
import { videos } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

// Detecta se o vídeo é vertical ou horizontal assim que os metadados carregam
function getVideoOrientation(videoEl: HTMLVideoElement): 'portrait' | 'landscape' {
  const { videoWidth, videoHeight } = videoEl;
  if (!videoWidth || !videoHeight) return 'landscape';
  return videoHeight > videoWidth ? 'portrait' : 'landscape';
}

export default function SurpriseVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Índice do vídeo em miniatura ativo (inline)
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  // Modal de tela cheia
  const [fullscreenVideo, setFullscreenVideo] = useState<{ src: string; titulo: string } | null>(null);
  const [orientation, setOrientation] = useState<'portrait' | 'landscape'>('landscape');
  const fullscreenRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const elements = sectionRef.current.querySelectorAll('.video-animate');
    gsap.fromTo(
      elements,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, { scope: sectionRef });

  // Abre modal em tela cheia
  const openFullscreen = useCallback((video: { src: string; titulo: string }) => {
    setFullscreenVideo(video);
    setOrientation('landscape'); // será corrigido ao carregar metadados
    // Bloqueia scroll do body
    document.body.style.overflow = 'hidden';
    // Anima overlay
    requestAnimationFrame(() => {
      if (overlayRef.current) {
        gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      }
    });
  }, []);

  // Fecha modal
  const closeFullscreen = useCallback(() => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
          setFullscreenVideo(null);
          document.body.style.overflow = '';
        },
      });
    } else {
      setFullscreenVideo(null);
      document.body.style.overflow = '';
    }
  }, []);

  // Detecta orientação real do vídeo ao carregar metadados
  const handleMetadata = useCallback(() => {
    if (fullscreenRef.current) {
      const detected = getVideoOrientation(fullscreenRef.current);
      setOrientation(detected);
    }
  }, []);

  // Estilos do player em tela cheia baseados na orientação
  const fullscreenVideoStyle: React.CSSProperties =
    orientation === 'portrait'
      ? {
          // Vídeo vertical: ocupa toda a altura, centra horizontalmente
          width: 'auto',
          height: '100%',
          maxHeight: '100dvh',
          maxWidth: '100vw',
          objectFit: 'contain',
        }
      : {
          // Vídeo horizontal: ocupa toda a largura
          width: '100%',
          height: 'auto',
          maxHeight: '100dvh',
          maxWidth: '100vw',
          objectFit: 'contain',
        };

  return (
    <>
      <section
        ref={sectionRef}
        className="w-full min-h-screen px-6 py-24 flex items-center"
        style={{ background: '#0A0A0F' }}
      >
        <div className="max-w-4xl mx-auto text-center w-full">
          <p className="video-animate font-body text-sm font-medium uppercase tracking-[0.2em] text-[#E8B4B4] mb-4">
            Uma Surpresa Especial
          </p>

          <h2 className="video-animate font-display text-3xl md:text-4xl font-medium text-[#D4A853] mb-4">
            Feito Só Para Ti
          </h2>

          <p className="video-animate font-accent text-lg md:text-xl italic text-[#E8E2D8] max-w-lg mx-auto mb-10">
            Fiz estes vídeos para te mostrar o quanto significas para mim. Cada fotograma está cheio de amor.
          </p>

          {/* Lista de vídeos */}
          <div className="video-animate space-y-6 max-w-3xl mx-auto">
            {videos.map((video, index) => (
              <div
                key={video.id}
                className="rounded-xl overflow-hidden"
                style={{
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
                  border: '1px solid rgba(212, 168, 83, 0.1)',
                }}
              >
                {/* Título + botão tela cheia */}
                <div className="px-4 py-3 flex items-center justify-between" style={{ background: '#1A1A25' }}>
                  <p className="font-body text-sm font-medium text-[#D4A853]">
                    {index + 1}. {video.titulo}
                  </p>
                  <button
                    onClick={() => openFullscreen(video)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-body font-medium transition-all duration-200 hover:scale-105 active:scale-95"
                    style={{
                      background: 'rgba(212, 168, 83, 0.15)',
                      color: '#D4A853',
                      border: '1px solid rgba(212, 168, 83, 0.3)',
                    }}
                    title="Abrir em tela cheia"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Tela Cheia</span>
                  </button>
                </div>

                {/* Player inline */}
                <div style={{ aspectRatio: '16/9' }} className="relative bg-[#12121A]">
                  {activeVideo !== index ? (
                    <>
                      <img
                        src={video.thumbnail}
                        alt={video.titulo}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#0A0A0F]/40">
                        <button
                          onClick={() => setActiveVideo(index)}
                          className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 active:scale-95"
                          style={{ background: 'linear-gradient(135deg, #D4A853, #E8C878)' }}
                        >
                          <Play className="w-7 h-7 text-[#0A0A0F] ml-1" fill="#0A0A0F" />
                        </button>
                      </div>
                    </>
                  ) : (
                    <video
                      src={video.src}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                      onEnded={() => setActiveVideo(null)}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Botões de reação */}
          <div className="video-animate flex items-center justify-center gap-4 mt-10">
            {['❤️', '😢', '😍', '🎉'].map((emoji) => (
              <button
                key={emoji}
                className="w-12 h-12 rounded-full flex items-center justify-center text-xl transition-all duration-200 hover:scale-110 active:scale-95"
                style={{
                  background: '#1A1A25',
                  border: '1px solid rgba(212, 168, 83, 0.15)',
                }}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MODAL TELA CHEIA ── */}
      {fullscreenVideo && (
        <div
          ref={overlayRef}
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{
            background: '#000',
            // Cobre a tela inteira incluindo safe areas do Android
            paddingTop: 'env(safe-area-inset-top, 0px)',
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
            paddingLeft: 'env(safe-area-inset-left, 0px)',
            paddingRight: 'env(safe-area-inset-right, 0px)',
          }}
          // Fecha ao clicar fora do vídeo
          onClick={(e) => {
            if (e.target === e.currentTarget) closeFullscreen();
          }}
        >
          {/* Botão fechar */}
          <button
            onClick={closeFullscreen}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95"
            style={{
              background: 'rgba(0,0,0,0.7)',
              border: '1px solid rgba(212, 168, 83, 0.4)',
              color: '#D4A853',
            }}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Título */}
          <p
            className="absolute top-4 left-1/2 -translate-x-1/2 font-body text-sm font-medium z-10 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(0,0,0,0.6)',
              color: '#D4A853',
              whiteSpace: 'nowrap',
            }}
          >
            {fullscreenVideo.titulo}
          </p>

          {/* Vídeo — adapta ao portrait ou landscape */}
          <video
            ref={fullscreenRef}
            src={fullscreenVideo.src}
            controls
            autoPlay
            playsInline
            onLoadedMetadata={handleMetadata}
            onEnded={closeFullscreen}
            style={fullscreenVideoStyle}
          />
        </div>
      )}
    </>
  );
}
