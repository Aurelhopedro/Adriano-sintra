import { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Contagem a partir de 3 de Junho de 2024 (marco do início desta jornada)
const TARGET_DATE = new Date('2024-06-03T00:00:00');

interface TimeUnits {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getElapsedTime(): TimeUnits {
  const now = new Date();
  const diff = now.getTime() - TARGET_DATE.getTime();

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

export default function TimeCounter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState<TimeUnits>(getElapsedTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getElapsedTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const units = sectionRef.current.querySelectorAll('.counter-unit');
    gsap.fromTo(
      units,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      }
    );
  }, { scope: sectionRef });

  const units = [
    { label: 'Dias', value: time.days },
    { label: 'Horas', value: time.hours },
    { label: 'Minutos', value: time.minutes },
    { label: 'Segundos', value: time.seconds },
  ];

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-[60vh] px-6 py-24 flex items-center"
      style={{ background: '#12121A' }}
    >
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] mb-10">
          Cada Momento de Dedicação
        </h2>

        <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
          {units.map((unit, index) => (
            <div key={unit.label} className="flex items-center gap-4 md:gap-6">
              <div className="counter-unit flex flex-col items-center">
                <span className="font-display text-4xl md:text-6xl font-semibold text-[#D4A853] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="font-body text-xs md:text-sm uppercase tracking-[0.1em] text-[#8A8498] mt-2">
                  {unit.label}
                </span>
              </div>
              {index < units.length - 1 && (
                <span className="font-display text-2xl md:text-3xl text-[#D4A853] -mt-6">:</span>
              )}
            </div>
          ))}
        </div>

        <p className="font-accent text-lg md:text-xl italic text-[#E8B4B4] mt-10">
          ...e a contar. Cada segundo de esforço valeu a pena.
        </p>
      </div>
    </section>
  );
}
