import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// ============================================================
// EDITA AQUI as fotos e mensagens do Pai e da Mãe
// ============================================================
const memoriasFamilia = [
  {
    id: 'pai',
    label: 'Pai',
    icon: '👨',
    foto: '/assets/Nota/foto%20do%20pai.png',
    mensagem: 'Obrigada por me teres criado e apoiado até esta formação. Serei sempre grata, pai. ❤️',
  },
  {
    id: 'mae',
    label: 'Mãe',
    icon: '👩',
    foto: '/assets/Nota/foto%20da%20m%C3%A3e.jpg',
    mensagem: 'Obrigada por me teres criado e apoiado até esta formação. Serei sempre grata, mãe. ❤️',
  },
];

type Membro = typeof memoriasFamilia[number];

export default function MemoryGarden() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activo, setActivo] = useState<Membro | null>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const pontos = sectionRef.current.querySelectorAll('.garden-ponto');
    gsap.fromTo(
      pontos,
      { opacity: 0, y: 50, scale: 0.8 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: 'back.out(1.5)',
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
      className="w-full min-h-screen px-6 py-24 relative overflow-hidden flex flex-col items-center justify-center"
      style={{ background: '#0A0A0F' }}
    >
      {/* Fundo suave */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-4xl w-full mx-auto relative z-10">
        <h2
          className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-4"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
        >
          Jardim de Memórias
        </h2>
        <p
          className="font-body text-base text-[#E8E2D8] text-center mb-20"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          Clica para revelar uma mensagem especial
        </p>

        {/* Dois pontos — Pai e Mãe */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-16 sm:gap-32">
          {memoriasFamilia.map((membro) => (
            <div
              key={membro.id}
              className="garden-ponto flex flex-col items-center gap-4"
            >
              <button
                onClick={() => setActivo(membro)}
                className="relative w-28 h-28 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 overflow-hidden"
                style={{
                  background: 'radial-gradient(circle, rgba(212,168,83,0.18) 0%, rgba(212,168,83,0.05) 100%)',
                  border: '2px solid rgba(212,168,83,0.5)',
                  boxShadow: '0 0 30px rgba(212,168,83,0.2)',
                }}
              >
                {/* Pulsar */}
                <span
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    border: '1px solid rgba(212,168,83,0.3)',
                    animation: 'ping 2s cubic-bezier(0,0,0.2,1) infinite',
                  }}
                />
                {membro.foto ? (
                  <img
                    src={membro.foto}
                    alt={membro.label}
                    className="w-full h-full object-cover rounded-full"
                  />
                ) : (
                  <span className="text-5xl">{membro.icon}</span>
                )}
              </button>

              <span
                className="font-display text-xl text-[#D4A853]"
                style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
              >
                {membro.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activo && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0A0A0F]/90 backdrop-blur-sm px-4"
          onClick={() => setActivo(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-2xl overflow-hidden flex flex-col"
            style={{
              background: '#111118',
              border: '1px solid rgba(212,168,83,0.3)',
              boxShadow: '0 0 60px rgba(212,168,83,0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão fechar */}
            <button
              onClick={() => setActivo(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(212,168,83,0.3)' }}
            >
              <X className="w-5 h-5 text-[#D4A853]" />
            </button>

            {/* Foto */}
            {activo.foto ? (
              <img
                src={activo.foto}
                alt={activo.label}
                className="w-full object-cover"
                style={{ maxHeight: '55vh' }}
              />
            ) : (
              <div
                className="w-full flex items-center justify-center"
                style={{ height: '220px', background: 'rgba(212,168,83,0.05)' }}
              >
                <span className="text-7xl">{activo.icon}</span>
              </div>
            )}

            {/* Mensagem */}
            <div className="px-6 py-6 text-center">
              <h3 className="font-display text-xl text-[#D4A853] mb-3">{activo.label}</h3>
              <p className="font-body text-sm text-[#E8E2D8] leading-relaxed whitespace-pre-line">
                {activo.mensagem || 'Mensagem em breve... 💛'}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
