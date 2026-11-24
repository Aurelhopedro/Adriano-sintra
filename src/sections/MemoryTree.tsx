import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const memories = [
  { id: 12, title: 'Miquéias 7:7', text: '"Eu, porém, olharei para o Senhor, esperarei no Deus da minha salvação; o meu Deus me ouvirá." Que este término seja também um louvor por tudo o que Deus permitiu alcançar.', x: 50, y: 45 },
];

interface Memory {
  id: number;
  title: string;
  text: string;
  x: number;
  y: number;
}

export default function MemoryTree() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const ornaments = sectionRef.current.querySelectorAll('.tree-ornament');
    gsap.fromTo(
      ornaments,
      { opacity: 0, scale: 0 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        stagger: 0.15,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      }
    );
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen px-6 py-24 relative overflow-hidden"
      style={{ background: '#0A0A0F' }}
    >
      {/* Fundo da árvore */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/tree-bg.jpg)',
          opacity: 0.5,
        }}
      />

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-3"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
          A Nossa Árvore de Memórias
        </h2>
        <p className="font-body text-base text-[#E8E2D8] text-center mb-12"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}>
          Clica no enfeite brilhante para revelar a mensagem
        </p>

        {/* Contentor da árvore */}
        <div className="relative w-full max-w-3xl mx-auto" style={{ height: '500px', minHeight: '400px' }}>
          {memories.map((memory) => (
            <button
              key={memory.id}
              className="tree-ornament absolute w-8 h-8 rounded-full cursor-pointer transition-transform duration-300 hover:scale-150"
              style={{
                left: `${memory.x}%`,
                top: `${memory.y}%`,
                background: 'radial-gradient(circle, #E8C878 0%, #D4A853 100%)',
                boxShadow: '0 0 20px rgba(212, 168, 83, 0.6), 0 0 40px rgba(212, 168, 83, 0.3)',
                animation: 'pulse-glow 2s ease-in-out infinite',
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => setActiveMemory(memory)}
              aria-label={`Memória: ${memory.title}`}
            />
          ))}
        </div>
      </div>

      {/* Modal de Memória */}
      {activeMemory && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0A0F]/85 backdrop-blur-sm px-6"
          onClick={() => setActiveMemory(null)}
        >
          <div
            className="max-w-md w-full rounded-2xl p-8 relative"
            style={{
              background: '#12121A',
              border: '1px solid rgba(212, 168, 83, 0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveMemory(null)}
              className="absolute top-4 right-4 text-[#8A8498] hover:text-[#D4A853] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-2xl font-medium text-[#D4A853] mb-4">
              {activeMemory.title}
            </h3>
            <p className="font-accent text-lg text-[#F5F0E8] leading-relaxed">
              {activeMemory.text}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
