import { useState, useEffect, useRef, useCallback } from 'react';

interface Heart {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  emoji: string;
}

interface MiniGameProps {
  onComplete?: () => void;
}

const EMOJIS = ['❤️', '💕', '💖', '💗', '💝', '🌸', '✨', '💫'];
const TARGET_SCORE = 12;

export default function MiniGame({ onComplete }: MiniGameProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);
  const nextIdRef = useRef(0);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const spawnIntervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  const spawnHeart = useCallback(() => {
    const newHeart: Heart = {
      id: nextIdRef.current++,
      x: Math.random() * 85 + 5,
      y: -8,
      speed: 0.25 + Math.random() * 0.55,
      size: 28 + Math.floor(Math.random() * 22),
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    };
    setHearts(prev => [...prev, newHeart]);
  }, []);

  useEffect(() => {
    if (!gameStarted || gameWon) return;

    spawnIntervalRef.current = setInterval(spawnHeart, 380);

    let lastTime = Date.now();
    const animate = () => {
      const now = Date.now();
      if (now - lastTime > 16) {
        setHearts(prev =>
          prev.map(h => ({ ...h, y: h.y + h.speed })).filter(h => h.y < 108)
        );
        lastTime = now;
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      clearInterval(spawnIntervalRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [gameStarted, gameWon, spawnHeart]);

  useEffect(() => {
    if (score >= TARGET_SCORE && !gameWon) {
      setGameWon(true);
      clearInterval(spawnIntervalRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);

      const burst = Array.from({ length: 60 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      }));
      setParticles(burst);
      setTimeout(() => onComplete?.(), 1200);
    }
  }, [score, gameWon, onComplete]);

  const catchHeart = useCallback((id: number, e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setHearts(prev => prev.filter(h => h.id !== id));
    setScore(prev => prev + 1);
    if ('vibrate' in navigator) navigator.vibrate(40);
  }, []);

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setHearts([]);
    setGameWon(false);
    setParticles([]);
  };

  const progress = Math.min((score / TARGET_SCORE) * 100, 100);

  return (
    <section
      className="relative w-full flex flex-col items-center justify-center py-16 px-4"
      style={{ minHeight: '100vh', background: 'linear-gradient(180deg, #0A0A0F 0%, #120820 50%, #0A0A0F 100%)' }}
    >
      {/* Stars background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.2 + Math.random() * 0.4,
            }}
          />
        ))}
      </div>

      {/* Title */}
      <div className="relative z-10 text-center mb-8">
        <h2
          className="text-3xl md:text-4xl font-bold mb-3"
          style={{ color: '#F9A8D4', fontFamily: 'Georgia, serif', textShadow: '0 0 20px rgba(249,168,212,0.4)' }}
        >
          💝 Um Jogo Só para Ti
        </h2>
        <p style={{ color: '#C084FC', fontSize: '1.05rem' }}>
          Apanha {TARGET_SCORE} corações para desbloquear algo especial
        </p>
      </div>

      {/* Victory screen */}
      {gameWon && (
        <div className="relative z-20 text-center animate-pulse">
          <div style={{ fontSize: '4rem' }}>🎉</div>
          <h3 className="text-2xl font-bold mt-3" style={{ color: '#F9A8D4' }}>
            Apanhaste todos os corações!
          </h3>
          <p style={{ color: '#C084FC', marginTop: '0.5rem' }}>A continuar a surpresa... ✨</p>
          {particles.map(p => (
            <div
              key={p.id}
              className="absolute pointer-events-none"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                fontSize: '1.4rem',
                animation: 'fall 1.5s ease-in forwards',
                animationDelay: `${Math.random() * 0.5}s`,
              }}
            >
              {p.emoji}
            </div>
          ))}
        </div>
      )}

      {/* Start screen */}
      {!gameStarted && !gameWon && (
        <div
          className="relative z-10 flex flex-col items-center gap-5 rounded-2xl p-8 text-center"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(249,168,212,0.2)',
            backdropFilter: 'blur(12px)',
            maxWidth: '360px',
            width: '100%',
          }}
        >
          <div style={{ fontSize: '3.5rem' }}>🎮</div>
          <h3 style={{ color: '#F9A8D4', fontSize: '1.3rem', fontWeight: 700 }}>Como Jogar</h3>
          <ul className="text-left space-y-2" style={{ color: '#C084FC', fontSize: '0.95rem' }}>
            <li>❤️ Toca nos corações que caem</li>
            <li>🎯 Apanha {TARGET_SCORE} para ganhar</li>
            <li>✨ Não os deixes escapar!</li>
          </ul>
          <button
            onClick={startGame}
            className="mt-2 px-8 py-3 rounded-full font-bold text-white transition-transform hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, #EC4899, #A855F7)',
              boxShadow: '0 4px 20px rgba(236,72,153,0.35)',
              fontSize: '1rem',
            }}
          >
            Começar 💖
          </button>
        </div>
      )}

      {/* Game area */}
      {gameStarted && !gameWon && (
        <div className="relative z-10 w-full" style={{ maxWidth: '480px' }}>
          {/* Score bar */}
          <div className="flex items-center gap-3 mb-4 px-2">
            <span style={{ color: '#F9A8D4', fontWeight: 700, fontSize: '1rem' }}>
              {score} / {TARGET_SCORE}
            </span>
            <div className="flex-1 rounded-full overflow-hidden" style={{ height: '8px', background: 'rgba(255,255,255,0.1)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #EC4899, #A855F7)',
                  boxShadow: '0 0 10px rgba(236,72,153,0.5)',
                }}
              />
            </div>
          </div>

          {/* Game canvas */}
          <div
            className="relative overflow-hidden rounded-2xl"
            style={{
              height: '60vh',
              maxHeight: '500px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(249,168,212,0.15)',
              touchAction: 'none',
            }}
          >
            {hearts.map(heart => (
              <button
                key={heart.id}
                className="absolute cursor-pointer select-none transition-transform hover:scale-125 active:scale-90"
                style={{
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                  fontSize: `${heart.size}px`,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  lineHeight: 1,
                  transform: 'translate(-50%, -50%)',
                  filter: 'drop-shadow(0 0 6px rgba(236,72,153,0.6))',
                }}
                onClick={e => catchHeart(heart.id, e)}
                onTouchStart={e => catchHeart(heart.id, e)}
                aria-label="Apanhar coração"
              >
                {heart.emoji}
              </button>
            ))}

            {hearts.length === 0 && (
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ color: 'rgba(249,168,212,0.4)', fontSize: '0.9rem' }}
              >
                Os corações estão a chegar... 💕
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes fall {
          0% { opacity: 1; transform: translateY(0) scale(1); }
          100% { opacity: 0; transform: translateY(40px) scale(0.5); }
        }
      `}</style>
    </section>
  );
}
