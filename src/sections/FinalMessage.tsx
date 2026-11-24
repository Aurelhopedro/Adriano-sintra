import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, RotateCcw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FinalMessageProps {
  onReplay: () => void;
}

export default function FinalMessage({ onReplay }: FinalMessageProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });

    tl.fromTo(
      sectionRef.current.querySelector('.final-heart'),
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, ease: 'back.out(1.7)' }
    )
    .fromTo(
      sectionRef.current.querySelector('.final-title'),
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.3'
    )
    .fromTo(
      sectionRef.current.querySelector('.final-message'),
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.4'
    )
    .fromTo(
      sectionRef.current.querySelector('.final-signature'),
      { opacity: 0 },
      { opacity: 1, duration: 0.6 },
      '-=0.3'
    )
    .fromTo(
      sectionRef.current.querySelector('.final-button'),
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.6 },
      '-=0.2'
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen relative flex items-center justify-center px-6 py-24"
      style={{ background: '#0A0A0F' }}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/assets/final-bg.jpg)',
          opacity: 0.4,
        }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.15) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto text-center">
        <div className="final-heart mb-6">
          <Heart
            className="w-12 h-12 text-[#D4A853] mx-auto"
            fill="#D4A853"
            style={{
              animation: 'pulse-glow 2s ease-in-out infinite',
              filter: 'drop-shadow(0 0 20px rgba(212,168,83,0.5))',
            }}
          />
        </div>

        <h2 className="final-title font-display text-3xl md:text-5xl font-semibold text-[#D4A853] mb-8 leading-tight">
          Parabéns Pela Conquista,{'\n'}Gabriela
        </h2>

        <p className="final-message font-accent text-base md:text-lg text-[#F5F0E8] leading-relaxed mb-10"
          style={{ lineHeight: 1.9 }}>
          Gabriela, ao chegar ao fim desta experiência, sinto-me cheio de orgulho por ti. És a prova
          viva de que dedicação e esforço valem a pena. Tornares-te Licenciada em Contabilidade e Administração
          pelo ISPOCAB é o resultado de noites sem dormir, dúvidas superadas e uma vontade inabalável de vencer.
          Que esta conquista seja apenas o início de tudo o que ainda vais alcançar. Estarei sempre por perto,
          torcendo por todo o caminho que ainda tens pela frente.
        </p>

        <p className="final-signature font-display text-xl font-medium text-[#E8B4B4]">
          Com toda a admiração,{'\n'}Aurélio
        </p>

        <button
          onClick={onReplay}
          className="final-button mt-12 px-8 py-3 rounded-full font-body font-medium text-sm transition-all duration-300 hover:scale-105 inline-flex items-center gap-2 border border-[#D4A853] text-[#D4A853] hover:bg-[rgba(212,168,83,0.1)]"
        >
          <RotateCcw className="w-4 h-4" />
          Reviver a Experiencia
        </button>

        <p className="mt-16 text-xs font-body text-[#8A8498]">
          Feito com muito orgulho para Gabriela Marques
        </p>
      </div>
    </section>
  );
}