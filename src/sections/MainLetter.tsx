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
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(212,168,83,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-2xl mx-auto w-full relative z-10">
        <p className="text-center text-sm font-body font-medium uppercase tracking-[0.2em] text-[#D4A853] mb-8">
          Uma Carta de Gratidão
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
            <div className="flex flex-col items-center mb-8">
              <Heart className="w-6 h-6 text-[#D4A853] mb-3" />
              <div className="w-24 h-[1px] bg-[#D4A853] opacity-30" />
            </div>

            <h3 className="font-display text-2xl font-medium text-[#D4A853] mb-6">
              Do meu coração para o vosso,
            </h3>

            <div className="font-accent text-base md:text-lg text-[#F5F0E8] space-y-5" style={{ lineHeight: 1.9 }}>
              <p>
                Há palavras que nunca chegam a ser ditas, não por falta de sentimento,
                mas porque a gratidão profunda por vezes silencia a voz. Hoje quero que
                essas palavras existam — escritas, guardadas, sentidas.
              </p>
              <p>
                Sou grato por cada pessoa que esteve presente nesta jornada. Pelos que ficaram
                quando foi difícil, pelos que acreditaram quando eu próprio duvidei, e pelos
                que comemoraram cada pequena vitória como se fosse a maior do mundo.
              </p>
              <p>
                Esta conquista não é só minha. É de todos os que investiram tempo, energia
                e amor em mim. Levo-os comigo para cada próximo passo que der.
              </p>
              <p>
                Que Deus abençoe cada um de vós tanto quanto me abençoaram ao estar ao meu lado.
                Com todo o meu amor e reconhecimento — obrigado.
              </p>
            </div>

            <div className="mt-8 text-right">
              <p className="font-display text-lg text-[#D4A853]">Adriano Sintra</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
