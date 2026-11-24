import { useRef, useState, useEffect, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

function CornerOrnament({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 60" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 4 L4 26 M4 4 L26 4" stroke="#D4A853" strokeWidth="1.5" opacity="0.75" />
      <path d="M4 4 Q 22 4 22 22" stroke="#D4A853" strokeWidth="1" opacity="0.45" fill="none" />
      <path d="M10 4 Q 4 4 4 10" stroke="#D4A853" strokeWidth="1" opacity="0.35" fill="none" />
      <circle cx="4" cy="4" r="2.5" fill="#D4A853" opacity="0.9" />
      <circle cx="15" cy="4" r="1.4" fill="#D4A853" opacity="0.5" />
      <circle cx="4" cy="15" r="1.4" fill="#D4A853" opacity="0.5" />
    </svg>
  );
}

interface ConfettiParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  rotation: number;
  speedX: number;
  speedY: number;
  rotationSpeed: number;
  shape: 'rect' | 'circle';
}

const COLORS = ['#D4A853', '#E8C878', '#E8B4B4', '#C48585', '#F5F0E8'];

// ============================================================
// Dados do Diploma — edita aqui se precisares de ajustar algo
// ============================================================
const DIPLOMA = {
  nome: 'Gabriela Joana Miguel Marques',
  curso: 'Licenciatura em Contabilidade e Administração',
  instituicao: 'Instituto Superior Politécnico Católico de Benguela – ISPOCAB',
  tema: 'Efeitos do IVA na Gestão de Pequenas Empresas de Construção Civil: Estudo de Caso na Empresa ART HERC Lda, no Município do Lobito',
  orientador: 'Adelino C. Gunge Santos, MSc',
  nota: '17,5 valores',
  data: '10 de Julho de 2026',
  foto: '/assets/diploma-photo.jpg',
};

export default function ConfettiCelebration() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<ConfettiParticle[]>([]);
  const [showDiploma, setShowDiploma] = useState(false);
  const [showPhoto, setShowPhoto] = useState(false);
  const animationRef = useRef<number>(0);

  const createParticles = useCallback(() => {
    const newParticles: ConfettiParticle[] = Array.from({ length: 120 }, (_, i) => ({
      id: i,
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
      y: -20 - Math.random() * 100,
      size: Math.random() * 8 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * 360,
      speedX: (Math.random() - 0.5) * 3,
      speedY: Math.random() * 3 + 1,
      rotationSpeed: (Math.random() - 0.5) * 10,
      shape: Math.random() > 0.5 ? 'rect' : 'circle',
    }));
    setParticles(newParticles);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let currentParticles = particles;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      currentParticles = currentParticles.map((p) => {
        const newP = {
          ...p,
          x: p.x + p.speedX,
          y: p.y + p.speedY,
          rotation: p.rotation + p.rotationSpeed,
          speedY: p.speedY + 0.02,
        };

        ctx.save();
        ctx.translate(newP.x, newP.y);
        ctx.rotate((newP.rotation * Math.PI) / 180);
        ctx.fillStyle = newP.color;

        if (newP.shape === 'rect') {
          ctx.fillRect(-newP.size / 2, -newP.size / 4, newP.size, newP.size / 2);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, newP.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();

        return newP;
      }).filter((p) => p.y < canvas.height + 20);

      if (currentParticles.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    if (particles.length > 0) {
      animate();
    }

    return () => {
      cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [particles]);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const content = sectionRef.current.querySelectorAll('.celebrate-animate');
    gsap.fromTo(
      content,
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

  const handleCelebrate = () => {
    createParticles();
    setShowDiploma(true);
  };

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-[80vh] px-6 py-24 relative overflow-hidden flex items-center justify-center"
      style={{ background: '#0A0A0F' }}
    >
      {/* Fundo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/confetti-bg.jpg)',
          opacity: 0.3,
        }}
      />

      {/* Canvas de confetti */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 10 }}
      />

      <div className="relative z-20 text-center">
        <h2 className="celebrate-animate font-display text-3xl md:text-4xl font-medium text-[#D4A853] mb-4">
          Vamos Celebrar a Tua Conquista!
        </h2>

        <p className="celebrate-animate font-accent text-lg md:text-xl italic text-[#F5F0E8] max-w-md mx-auto mb-10">
          Terminar e defender uma monografia é uma vitória enorme — e merece ser celebrada em grande!
        </p>

        <button
          onClick={handleCelebrate}
          className="celebrate-animate px-10 py-4 rounded-full font-body font-medium text-base transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
          style={{
            background: 'linear-gradient(135deg, #D4A853 0%, #E8C878 50%, #D4A853 100%)',
            color: '#0A0A0F',
            boxShadow: '0 4px 30px rgba(212, 168, 83, 0.4)',
          }}
        >
          <Award className="w-5 h-5" />
          🎉 Celebrar e Ver o Diploma 🎉
        </button>
      </div>

      {/* Modal do Diploma */}
      {showDiploma && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A0A0F]/90 backdrop-blur-sm px-4 py-8"
          onClick={() => setShowDiploma(false)}
        >
          <div
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl"
            style={{
              background: 'linear-gradient(180deg, #14141C 0%, #0F0F16 100%)',
              border: '3px double #D4A853',
              boxShadow: '0 0 80px rgba(212, 168, 83, 0.3), inset 0 0 0 1px rgba(212,168,83,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão fechar */}
            <button
              onClick={() => setShowDiploma(false)}
              className="fixed md:absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(212,168,83,0.3)' }}
            >
              <X className="w-5 h-5 text-[#D4A853]" />
            </button>

            {/* Moldura interior */}
            <div
              className="relative m-3 md:m-5 rounded-xl px-5 py-9 md:px-9 md:py-11 text-center overflow-hidden"
              style={{ border: '1px solid rgba(212, 168, 83, 0.45)' }}
            >
              {/* Ornamentos de canto */}
              <CornerOrnament className="absolute top-2 left-2 w-9 h-9 md:w-11 md:h-11" />
              <CornerOrnament className="absolute top-2 right-2 w-9 h-9 md:w-11 md:h-11 -scale-x-100" />
              <CornerOrnament className="absolute bottom-2 left-2 w-9 h-9 md:w-11 md:h-11 -scale-y-100" />
              <CornerOrnament className="absolute bottom-2 right-2 w-9 h-9 md:w-11 md:h-11 -scale-x-100 -scale-y-100" />

              {/* Foto (clica para ver em tamanho maior) */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowPhoto(true);
                }}
                className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden mx-auto mb-4 block cursor-zoom-in transition-transform hover:scale-105"
                style={{
                  border: '2px solid #D4A853',
                  boxShadow: '0 0 20px rgba(212, 168, 83, 0.35)',
                }}
                aria-label="Ver foto em tamanho maior"
              >
                <img
                  src={DIPLOMA.foto}
                  alt={DIPLOMA.nome}
                  className="w-full h-full object-cover"
                />
              </button>

              <Award className="w-6 h-6 text-[#D4A853] mx-auto mb-3" strokeWidth={1.5} />

              <h3
                className="font-display font-bold text-[#D4A853] mb-1 leading-none"
                style={{
                  fontSize: 'clamp(1.8rem, 6vw, 2.6rem)',
                  letterSpacing: '0.04em',
                  textShadow: '0 2px 18px rgba(212,168,83,0.35)',
                }}
              >
                DIPLOMA
              </h3>

              <p className="font-body text-[10px] md:text-xs uppercase tracking-[0.25em] text-[#8A8498] mb-4">
                De Conclusão de Curso
              </p>

              <div className="flex items-center justify-center gap-2 mb-5">
                <div className="w-10 h-[1px] bg-[#D4A853] opacity-50" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#D4A853] opacity-70" />
                <div className="w-10 h-[1px] bg-[#D4A853] opacity-50" />
              </div>

              <p className="font-body text-xs text-[#E8E2D8] mb-1">Certifica-se que</p>
              <h4 className="font-display text-xl md:text-2xl font-semibold text-[#D4A853] mb-3 leading-tight">
                {DIPLOMA.nome}
              </h4>

              <p className="font-body text-xs md:text-sm text-[#F5F0E8] leading-relaxed mb-4">
                concluiu com sucesso a <span className="text-[#D4A853]">{DIPLOMA.curso}</span>, pelo{' '}
                <span className="text-[#D4A853]">{DIPLOMA.instituicao}</span>, tendo defendido a monografia intitulada:
              </p>

              <p className="font-accent text-sm md:text-base italic text-[#E8B4B4] mb-6 leading-relaxed">
                "{DIPLOMA.tema}"
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center mb-6">
                <div>
                  <p className="font-body text-[9px] uppercase tracking-[0.15em] text-[#8A8498] mb-1">Orientador</p>
                  <p className="font-body text-xs text-[#F5F0E8]">{DIPLOMA.orientador}</p>
                </div>
                <div>
                  <p className="font-body text-[9px] uppercase tracking-[0.15em] text-[#8A8498] mb-1">Nota Final</p>
                  <p className="font-display text-lg font-semibold text-[#D4A853]">{DIPLOMA.nota}</p>
                </div>
                <div>
                  <p className="font-body text-[9px] uppercase tracking-[0.15em] text-[#8A8498] mb-1">Data da Defesa</p>
                  <p className="font-body text-xs text-[#F5F0E8]">{DIPLOMA.data}</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-16 h-[1px] bg-[#D4A853] opacity-30" />
                <div className="w-1 h-1 rotate-45 bg-[#D4A853] opacity-40" />
                <div className="w-16 h-[1px] bg-[#D4A853] opacity-30" />
              </div>

              <p className="font-body text-[9px] uppercase tracking-[0.2em] text-[#8A8498] mb-1">
                Com todo o orgulho
              </p>
              <p
                className="font-accent italic text-[#E8C878]"
                style={{ fontSize: '1.4rem', textShadow: '0 2px 10px rgba(212,168,83,0.3)' }}
              >
                Aurélio
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Lightbox da foto */}
      {showPhoto && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0A0A0F]/95 backdrop-blur-sm px-6"
          onClick={() => setShowPhoto(false)}
        >
          <button
            onClick={() => setShowPhoto(false)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(212,168,83,0.3)' }}
            aria-label="Fechar"
          >
            <X className="w-5 h-5 text-[#D4A853]" />
          </button>
          <img
            src={DIPLOMA.foto}
            alt={DIPLOMA.nome}
            className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            style={{ boxShadow: '0 0 60px rgba(212,168,83,0.25)' }}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
