import { useRef, useState, useEffect, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { galeriaEstrelas } from '../data/media';

gsap.registerPlugin(ScrollTrigger);

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  twinkleSpeed: number;
  imagem: string;
}

interface ShootingStarData {
  id: number;
  top: number;
  left: number;
  dx: number;
  dy: number;
  angle: number;
  duration: number;
}

interface WishData {
  id: number;
  text: string;
  top: number;
  left: number;
}

const WISH_MESSAGES = [
  'Um desejo apanhado ✨',
  'Que este ano te traga tudo o que mereces',
  'Orgulho de ti, sempre',
  'Cada esforço valeu a pena',
  'O céu também celebra contigo',
  'Mais uma estrela para a tua coleção',
];

export default function StarrySky() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [stars, setStars] = useState<Star[]>([]);
  const [activeImagem, setActiveImagem] = useState<string | null>(null);
  const [clickedOrder, setClickedOrder] = useState<number[]>([]);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [shootingStars, setShootingStars] = useState<ShootingStarData[]>([]);
  const [wishes, setWishes] = useState<WishData[]>([]);
  const idCounter = useRef(0);

  useEffect(() => {
    // Número de estrelas = número de imagens na galeria
    const generated: Star[] = galeriaEstrelas.map((imagem, i) => ({
      id: i,
      x: Math.random() * 90 + 5,
      y: Math.random() * 90 + 5,
      size: Math.random() * 3 + 1.5,
      opacity: Math.random() * 0.6 + 0.3,
      twinkleSpeed: Math.random() * 2 + 1,
      imagem,
    }));
    setStars(generated);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const starEls = sectionRef.current.querySelectorAll('.sky-star');
    gsap.fromTo(
      starEls,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.5,
        stagger: { each: 0.05, from: 'random' },
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, { scope: sectionRef, dependencies: [stars] });

  // ------------------------------------------------------------------
  // Parallax: o céu reage ao toque/arraste ou ao movimento do rato
  // ------------------------------------------------------------------
  const updateParallax = useCallback((clientX: number, clientY: number) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((clientY - rect.top) / rect.height) * 2 - 1;
    setParallax({ x: nx, y: ny });
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => updateParallax(e.clientX, e.clientY),
    [updateParallax]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      const t = e.touches[0];
      if (t) updateParallax(t.clientX, t.clientY);
    },
    [updateParallax]
  );

  // ------------------------------------------------------------------
  // Estrelas cadentes: aparecem periodicamente e podem ser apanhadas
  // ------------------------------------------------------------------
  useEffect(() => {
    const spawn = () => {
      const id = idCounter.current++;
      const top = Math.random() * 40 + 5;
      const left = Math.random() * 50 + 5;
      const angle = Math.random() * 20 + 25; // graus
      const distance = Math.random() * 40 + 45; // vw aprox.
      const rad = (angle * Math.PI) / 180;
      const dx = Math.cos(rad) * distance;
      const dy = Math.sin(rad) * distance;
      const duration = Math.random() * 0.6 + 1.1;

      setShootingStars((prev) => [...prev, { id, top, left, dx, dy, angle, duration }]);

      // Remove automaticamente depois de terminar a animação
      window.setTimeout(() => {
        setShootingStars((prev) => prev.filter((s) => s.id !== id));
      }, duration * 1000 + 100);
    };

    const interval = window.setInterval(spawn, Math.random() * 2500 + 3200);
    return () => window.clearInterval(interval);
  }, []);

  const catchShootingStar = useCallback((s: ShootingStarData, e: React.MouseEvent) => {
    e.stopPropagation();
    setShootingStars((prev) => prev.filter((item) => item.id !== s.id));

    const wishId = idCounter.current++;
    const text = WISH_MESSAGES[Math.floor(Math.random() * WISH_MESSAGES.length)];
    setWishes((prev) => [...prev, { id: wishId, text, top: s.top, left: s.left }]);
    window.setTimeout(() => {
      setWishes((prev) => prev.filter((w) => w.id !== wishId));
    }, 2300);
  }, []);

  // ------------------------------------------------------------------
  // Estrelas de memória: clicar revela a foto e vai desenhando a
  // constelação, ligando cada estrela visitada à anterior
  // ------------------------------------------------------------------
  const handleStarClick = useCallback((star: Star) => {
    setActiveImagem(star.imagem);
    setClickedOrder((prev) => (prev.includes(star.id) ? prev : [...prev, star.id]));
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen px-6 py-24 relative overflow-hidden"
      style={{ background: '#0A0A0F' }}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
    >
      {/* Fundo estrelado com parallax (camada distante) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: 'url(/assets/star-bg.jpg)',
          opacity: 0.5,
          transform: `translate(${parallax.x * 8}px, ${parallax.y * 8}px) scale(1.05)`,
          transition: 'transform 0.4s ease-out',
        }}
      />

      {/* Camada de estrelas cadentes (próxima, reage mais ao movimento) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          transform: `translate(${parallax.x * 16}px, ${parallax.y * 16}px)`,
          transition: 'transform 0.35s ease-out',
        }}
      >
        {shootingStars.map((s) => (
          <button
            key={s.id}
            onClick={(e) => catchShootingStar(s, e)}
            className="shooting-star-btn absolute z-20 pointer-events-auto"
            style={
              {
                top: `${s.top}%`,
                left: `${s.left}%`,
                animationDuration: `${s.duration}s`,
                '--dx': `${s.dx}vw`,
                '--dy': `${s.dy}vh`,
              } as React.CSSProperties
            }
            aria-label="Apanhar estrela cadente"
          >
            <span
              className="block w-10 h-[2px] rounded-full"
              style={{
                background: 'linear-gradient(90deg, transparent, #E8C878, #FFFFFF)',
                transform: `rotate(${s.angle}deg)`,
                boxShadow: '0 0 10px rgba(232,200,120,0.8)',
              }}
            />
          </button>
        ))}

        {/* Mensagens de desejo apanhado */}
        {wishes.map((w) => (
          <div
            key={w.id}
            className="wish-text absolute z-30 font-accent italic text-sm md:text-base text-[#E8C878]"
            style={{
              top: `${w.top}%`,
              left: `${w.left}%`,
              textShadow: '0 2px 10px rgba(0,0,0,0.9)',
            }}
          >
            {w.text}
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2
          className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-4"
          style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}
        >
          Monografia Congelada
        </h2>
        <p
          className="font-body text-base text-[#E8E2D8] text-center mb-2"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          Cada estrela guarda um capítulo desta caminhada até à defesa
        </p>
        <p
          className="font-body text-xs text-[#8A8498] text-center mb-12"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.8)' }}
        >
          Toca nas estrelas para reveres as memórias — e apanha as estrelas cadentes se conseguires ✨
        </p>

        {/* Campo de estrelas */}
        <div ref={fieldRef} className="relative w-full" style={{ height: '500px' }}>
          {stars.length === 0 && (
            <p className="text-center text-[#8A8498] text-sm mt-20">
              As estrelas aparecem assim que adicionares as imagens à galeria ✨
            </p>
          )}

          {/* Linhas da constelação, ligando as estrelas já visitadas */}
          {clickedOrder.length > 1 && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {clickedOrder.slice(1).map((id, idx) => {
                const prev = stars.find((s) => s.id === clickedOrder[idx]);
                const curr = stars.find((s) => s.id === id);
                if (!prev || !curr) return null;
                return (
                  <line
                    key={id}
                    x1={prev.x}
                    y1={prev.y}
                    x2={curr.x}
                    y2={curr.y}
                    stroke="#D4A853"
                    strokeWidth="0.15"
                    className="constellation-line"
                  />
                );
              })}
            </svg>
          )}

          {stars.map((star) => (
            <button
              key={star.id}
              className="sky-star absolute rounded-full cursor-pointer transition-transform duration-200 hover:scale-[2.5]"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size * 3}px`,
                height: `${star.size * 3}px`,
                background: star.size > 3 ? '#E8C878' : '#D4A853',
                opacity: star.opacity,
                boxShadow: clickedOrder.includes(star.id)
                  ? `0 0 ${star.size * 5}px rgba(232, 200, 120, 0.9)`
                  : `0 0 ${star.size * 3}px rgba(212, 168, 83, 0.5)`,
                animation: `twinkle ${star.twinkleSpeed}s ease-in-out infinite`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => handleStarClick(star)}
              aria-label="Ver memória"
            />
          ))}
        </div>

        {clickedOrder.length > 0 && clickedOrder.length < stars.length && (
          <p className="text-center font-body text-[11px] text-[#8A8498] mt-4">
            {clickedOrder.length} de {stars.length} memórias reveladas — continua a explorar o céu
          </p>
        )}
        {stars.length > 0 && clickedOrder.length === stars.length && (
          <p className="text-center font-accent italic text-sm text-[#E8C878] mt-4">
            Encontraste todas as estrelas — a constelação está completa ✨
          </p>
        )}
      </div>

      {/* Modal com imagem */}
      {activeImagem && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0A0A0F]/90 backdrop-blur-sm px-4"
          onClick={() => setActiveImagem(null)}
        >
          <div
            className="relative max-w-lg w-full rounded-2xl overflow-hidden"
            style={{
              border: '1px solid rgba(212, 168, 83, 0.3)',
              boxShadow: '0 0 60px rgba(212, 168, 83, 0.15)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Botão fechar */}
            <button
              onClick={() => setActiveImagem(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
              style={{ background: 'rgba(10,10,15,0.8)', border: '1px solid rgba(212,168,83,0.3)' }}
            >
              <X className="w-5 h-5 text-[#D4A853]" />
            </button>

            {/* Imagem */}
            <img
              src={activeImagem}
              alt="Memória"
              className="w-full h-full object-cover"
              style={{ maxHeight: '80vh' }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
