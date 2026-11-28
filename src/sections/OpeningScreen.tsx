import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

interface OpeningScreenProps {
  onEnter: () => void;
}

export default function OpeningScreen({ onEnter }: OpeningScreenProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

    tl.fromTo(
      photoRef.current,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1, delay: 0.3 }
    )
    .fromTo(
      nameRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.5'
    )
    .fromTo(
      subtitleRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8 },
      '-=0.4'
    )
    .fromTo(
      buttonRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6 },
      '-=0.3'
    )
    .fromTo(
      hintRef.current,
      { opacity: 0 },
      { opacity: 0.6, duration: 0.6 },
      '-=0.2'
    );
  }, { scope: containerRef });

  const handleEnter = () => {
    // ✅ Chama onEnter IMEDIATAMENTE — ainda dentro do evento de clique
    // Isto é crítico para o autoplay de áudio funcionar nos browsers
    onEnter();

    // Animação de saída (apenas visual, música já foi iniciada)
    gsap.to(containerRef.current, {
      opacity: 0,
      duration: 0.5,
    });
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{ background: '#0A0A0F' }}
    >
      {/* Golden glow behind photo */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
        {/* Foto do homenageado */}
        <div
          ref={photoRef}
          className="w-[200px] h-[200px] md:w-[280px] md:h-[280px] rounded-full overflow-hidden border-[3px] border-[#D4A853]"
          style={{
            boxShadow: '0 0 60px rgba(212, 168, 83, 0.3)',
          }}
        >
          <img
            src="/assets/hero-photo.jpg"
            alt="Adriano Sintra"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Nome */}
        <h1
          ref={nameRef}
          className="font-display text-[2.5rem] md:text-[4rem] font-semibold mt-8 tracking-wide text-golden-gradient leading-tight"
        >
          ADRIANO SINTRA
        </h1>

        {/* Subtítulo */}
        <p
          ref={subtitleRef}
          className="font-accent text-xl md:text-2xl italic mt-4 text-[#E8E2D8]"
        >
          Um presente especial para celebrar esta grande conquista.
        </p>

        {/* Botão */}
        <button
          ref={buttonRef}
          onClick={handleEnter}
          className="mt-10 px-10 py-4 rounded-full font-body font-medium text-base transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{
            background: 'linear-gradient(135deg, #D4A853 0%, #E8C878 50%, #D4A853 100%)',
            color: '#0A0A0F',
            boxShadow: '0 4px 30px rgba(212, 168, 83, 0.4)',
          }}
        >
          ABRIR A MINHA HOMENAGEM
        </button>

        {/* Dica de áudio */}
        <p
          ref={hintRef}
          className="absolute -bottom-20 text-sm text-[#8A8498] animate-pulse"
        >
          Aumenta o volume para uma melhor experiência 🎵
        </p>
      </div>
    </div>
  );
}
