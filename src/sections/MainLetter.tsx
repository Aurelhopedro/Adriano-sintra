import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function MainLetter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !cardRef.current) return;

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen flex items-center justify-center px-6 py-24"
      style={{ background: '#0A0A0F' }}
    >
      {/* Brilho dourado */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-2xl mx-auto w-full relative z-10">
        <p className="text-center text-sm font-body font-medium uppercase tracking-[0.2em] text-[#D4A853] mb-8">
          Uma Mensagem Para Ti
        </p>

        <div
          ref={cardRef}
          className="relative rounded-lg overflow-hidden"
          style={{
            backgroundImage: 'url(/assets/letter-paper.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
            border: '1px solid rgba(212, 168, 83, 0.15)',
          }}
        >
          <div className="p-8 md:p-12">
            {/* Cabeçalho */}
            <div className="flex flex-col items-center mb-8">
              <Heart className="w-6 h-6 text-[#D4A853] mb-3" />
              <div className="w-24 h-[1px] bg-[#D4A853] opacity-30" />
            </div>

            {/* Saudação */}
            <h3 className="font-display text-2xl font-medium text-[#D4A853] mb-6">
              Querida Gabriela,
            </h3>

            {/* Corpo da carta */}
            <div className="font-accent text-base md:text-lg text-[#F5F0E8] space-y-5" style={{ lineHeight: 1.9 }}>
              <p>
                Neste dia, enquanto celebras esta grande conquista, encontro-me tomado pelo
                privilégio de te conhecer. A tua presença na minha vida é motivo de grande
                gratidão e admiração.
              </p>
              <p>
                Desde que os nossos caminhos se cruzaram, testemunhei a tua dedicação, a tua
                garra e a tua determinação em ir sempre mais além. Acompanhar essa jornada foi
                inspirador, e vejo em ti um exemplo de força e superação.
              </p>
              <p>
                A tua força inspira-me e a tua bondade humilha-me. Cada conquista tua é um
                lembrete de que trabalho e persistência realmente valem a pena, e sou grato
                por poder celebrar isso ao teu lado.
              </p>
              <p>
                Neste dia especial, quero que saibas que és admirada e respeitada além de
                qualquer medida. Que esta nova fase da tua vida te traga todo o sucesso,
                reconhecimento e alegria que tão generosamente dás a todos à tua volta.
              </p>
            </div>

            {/* Fecho */}
            <p className="font-accent text-lg italic text-[#E8E2D8] mt-8">
              Com toda a admiração,
            </p>

            {/* Assinatura */}
            <p className="font-display text-2xl font-semibold text-[#D4A853] mt-3">
              Aurélio
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}