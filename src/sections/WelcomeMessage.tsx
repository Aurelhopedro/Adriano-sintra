import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function WelcomeMessage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const decorRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const sigRef = useRef<HTMLParagraphElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
      },
    });

    tl.fromTo(decorRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.6 })
      .fromTo(titleRef.current, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.3')
      .fromTo(bodyRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8 }, '-=0.4')
      .fromTo(sigRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.3');
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen flex items-center justify-center px-6 py-24"
      style={{ background: '#0A0A0F' }}
    >
      <div className="max-w-2xl mx-auto text-center relative">
        {/* Rosa brilho */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(232,180,180,0.08) 0%, transparent 70%)',
          }}
        />

        {/* Linha decorativa */}
        <div ref={decorRef} className="flex items-center justify-center gap-3 mb-10">
          <div className="w-12 h-[1px] bg-[#D4A853] opacity-40" />
          <Heart className="w-4 h-4 text-[#D4A853]" fill="#D4A853" />
          <div className="w-12 h-[1px] bg-[#D4A853] opacity-40" />
        </div>

        <h2
          ref={titleRef}
          className="font-display text-3xl md:text-5xl font-medium text-[#D4A853] mb-8"
        >
          Parabéns, Gabriela
        </h2>

        <p
          ref={bodyRef}
          className="font-accent text-lg md:text-xl text-[#F5F0E8] leading-relaxed"
          style={{ lineHeight: 1.8 }}
        >
          Neste momento tão importante da tua vida, quis dar-te algo tão especial quanto esta conquista.
          Isto não é apenas uma mensagem — é um tributo à responsável, proactiva e dedicada mulher
          que passou anos a construir a sua Licenciatura em Contabilidade e Administração no ISPOCAB.
          Cada parte desta experiência foi criada a pensar em ti, porque mereces celebrar esta conquista
          em grande estilo.
        </p>

        <p
          ref={sigRef}
          className="font-accent text-base italic text-[#E8B4B4] mt-10 text-right"
        >
          Com muito orgulho,<br />
          Aurélio
        </p>
      </div>
    </section>
  );
}