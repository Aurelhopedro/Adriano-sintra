import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const timelineEvents = [
  { date: '2006 – 2013', year: '', title: 'Escola do Simulambuco', desc: '2ª à 6ª Classe, em Cabinda — os primeiros passos de uma longa e bonita caminhada.' },
  { date: '2014 – 2016', year: '', title: 'Colégio Padre Pitra', desc: '7ª, 8ª e 9ª Classe, em Cabinda.' },
  { date: '2017', year: '', title: 'Colégio Pitágoras', desc: '10ª Classe, Curso de Contabilidade e Gestão, em Lubango.' },
  { date: '2018 – 2020/21', year: '', title: 'Complexo Escolar Bankazi', desc: 'Curso Médio em Contabilidade e Gestão, da 11ª à 13ª Classe.' },
  { date: '2021 – 2025/26', year: '', title: 'ISPOCAB', desc: 'Licenciatura em Contabilidade e Administração no Instituto Superior Politécnico Católico de Benguela.' },
  { date: '10 de Julho', year: '2026', title: 'A Defesa', desc: 'O dia em que mostraste ao mundo tudo o que conquistaste, depois de tantos anos de dedicação.' },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const items = sectionRef.current.querySelectorAll('.timeline-item');
    gsap.fromTo(
      items,
      { opacity: 0, x: (i) => (i % 2 === 0 ? -30 : 30) },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );

    const line = sectionRef.current.querySelector('.timeline-line');
    if (line) {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      );
    }
  }, { scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen px-6 py-24"
      style={{ background: '#0A0A0F' }}
    >
      <div className="max-w-4xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-16">
          A Tua Jornada Até Aqui
        </h2>

        <div className="relative">
          <div
            className="timeline-line absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#D4A853] origin-top md:-translate-x-[1px]"
            style={{ opacity: 0.3 }}
          />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`timeline-item relative flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-[#D4A853] -translate-x-[5px] mt-2 shadow-lg shadow-[#D4A853]/30" />

                <div className={`ml-12 md:ml-0 md:w-[45%] ${index % 2 === 0 ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'}`}>
                  <span className="inline-block px-4 py-1 rounded-full text-xs font-body font-medium bg-[#D4A853] text-[#0A0A0F] mb-2">
                    {event.date} {event.year}
                  </span>
                  <h3 className="font-display text-xl font-medium text-[#D4A853] mt-2">
                    {event.title}
                  </h3>
                  <p className="font-body text-sm text-[#E8E2D8] mt-2 leading-relaxed">
                    {event.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
