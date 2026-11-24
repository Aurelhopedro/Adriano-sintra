import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { src: '/assets/galeria/Gsstúdioangola-4.jpg', title: 'Momentos Dourados', desc: 'O teu sorriso ilumina o meu mundo' },
  { src: '/assets/galeria/Gsstúdioangola-5.jpg', title: 'Surpresas Especiais', desc: 'Cada presente tem um pedaço do meu coração' },
  { src: '/assets/galeria/Gsstúdioangola-13.jpg', title: 'Sonhos ao Pôr do Sol', desc: 'A caminhar juntos para o sempre' },
  { src: '/assets/galeria/Gsstúdioangola-16.jpg', title: 'Amor em Flor', desc: 'Como as flores, o meu amor por ti cresce' },
  { src: '/assets/galeria/Gsstúdioangola-18.jpg', title: 'Noites à Luz das Velas', desc: 'Momentos íntimos só para nós' },
  { src: '/assets/galeria/Gsstúdioangola-22.jpg', title: 'Noites Estreladas', desc: 'Sob o mesmo céu, sempre unidos' },
  { src: '/assets/galeria/Gsstúdioangola-26.jpg', title: 'Cumplicidade', desc: 'Dois corações, uma só alma' },
  { src: '/assets/galeria/Gsstúdioangola-30.jpg', title: 'Instantes Únicos', desc: 'Cada segundo contigo é especial' },
  { src: '/assets/galeria/Gsstúdioangola-31.jpg', title: 'Sorrisos Eternos', desc: 'O teu riso é a minha música favorita' },
  { src: '/assets/galeria/Gsstúdioangola-34.jpg', title: 'Luz dos Meus Olhos', desc: 'Iluminas tudo à tua volta' },
  { src: '/assets/galeria/Gsstúdioangola-38.jpg', title: 'Memórias Preciosas', desc: 'Guardadas para sempre no meu coração' },
  { src: '/assets/galeria/Gsstúdioangola-47.jpg', title: 'Abraço do Tempo', desc: 'Parado neste momento contigo' },
  { src: '/assets/galeria/Gsstúdioangola-52.jpg', title: 'Beleza Infinita', desc: 'Mais linda a cada olhar' },
  { src: '/assets/galeria/Gsstúdioangola-62.jpg', title: 'Sintonia Perfeita', desc: 'Em harmonia com o meu universo' },
  { src: '/assets/galeria/Gsstúdioangola-68.jpg', title: 'Rainha do Meu Mundo', desc: 'Onde quer que estejas, és a minha casa' },
  { src: '/assets/galeria/Gsstúdioangola-69.jpg', title: 'Olhar que Diz Tudo', desc: 'Sem palavras, já me disseste tudo' },
  { src: '/assets/galeria/Gsstúdioangola-73.jpg', title: 'Encanto Real', desc: 'Mais do que um sonho, és a minha realidade' },
  { src: '/assets/galeria/Gsstúdioangola-73-1.jpg', title: 'Dupla Perfeita', desc: 'Juntos somos invencíveis' },
  { src: '/assets/galeria/Gsstúdioangola-74.jpg', title: 'Flor Rara', desc: 'Única em todo o universo' },
  { src: '/assets/galeria/Gsstúdioangola-75.jpg', title: 'Magia Contigo', desc: 'Cada dia é uma aventura ao teu lado' },
  { src: '/assets/galeria/Gsstúdioangola-76.jpg', title: 'Paz Profunda', desc: 'Contigo encontrei o meu lugar no mundo' },
  { src: '/assets/galeria/Gsstúdioangola-78.jpg', title: 'Energia Pura', desc: 'A tua presença transforma tudo' },
  { src: '/assets/galeria/Gsstúdioangola-80.jpg', title: 'Para Sempre', desc: 'Este amor não tem fim' },
];

// Bloqueia clique direito e drag nas imagens
const blockDownload = (e: React.MouseEvent | React.DragEvent) => e.preventDefault();

export default function MemoryGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const cards = sectionRef.current.querySelectorAll('.gallery-card');
    gsap.fromTo(
      cards,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.15,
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
      className="w-full min-h-screen px-6 py-24"
      style={{ background: '#12121A' }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-3">
          Momentos Contigo
        </h2>
        <p className="font-accent text-lg md:text-xl italic text-[#E8E2D8] text-center mb-12">
          Cada momento passado contigo é um tesouro que guardo perto do meu coração
        </p>

        {/* Grelha de Fotos */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="gallery-card group relative overflow-hidden rounded-xl cursor-pointer"
              style={{ aspectRatio: index % 3 === 1 ? '2:3' : '3:2' }}
              onClick={() => setSelectedImage(item.src)}
            >
              <img
                src={item.src}
                alt={item.title}
                className="gallery-clickable w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                onContextMenu={blockDownload}
                onDragStart={blockDownload}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-4">
                <h3 className="font-body font-medium text-[#F5F0E8] text-sm md:text-base">
                  {item.title}
                </h3>
                <p className="font-body text-xs md:text-sm text-[#E8E2D8] opacity-80">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Cartão de Vídeo */}
        <div className="mt-10 max-w-3xl mx-auto">
          <div className="gallery-card group relative overflow-hidden rounded-xl cursor-pointer" style={{ aspectRatio: '16:9' }}>
            <img
              src="/assets/video-thumbnail.jpg"
              alt="Vídeo Especial"
              className="gallery-clickable w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onContextMenu={blockDownload}
              onDragStart={blockDownload}
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0A0A0F]/30 group-hover:bg-[#0A0A0F]/20 transition-colors">
              <div
                className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                style={{ background: 'linear-gradient(135deg, #D4A853, #E8C878)' }}
              >
                <Play className="w-6 h-6 md:w-8 md:h-8 text-[#0A0A0F] ml-1" fill="#0A0A0F" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0A0F]/90 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-6 right-6 text-[#D4A853] hover:text-[#E8C878] transition-colors">
            <X className="w-8 h-8" />
          </button>
          <img
            src={selectedImage}
            alt="Galeria"
            className="gallery-clickable max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
            onContextMenu={blockDownload}
            onDragStart={blockDownload}
          />
        </div>
      )}
    </section>
  );
}
