import { useRef, useState, useEffect, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, Pause, SkipBack, SkipForward, Music, Repeat, Repeat1 } from 'lucide-react';
import { musicas } from '../data/media';
import { useBackgroundMusic } from '@/context/BackgroundMusicContext';

gsap.registerPlugin(ScrollTrigger);

// Modos de repetição: off → all → one → off
type RepeatMode = 'off' | 'all' | 'one';

function formatTime(seconds: number): string {
  if (isNaN(seconds) || !isFinite(seconds)) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function SpecialPlaylist() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [currentSong, setCurrentSong] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('off');
  const { pause: pauseBg, resume: resumeBg } = useBackgroundMusic();

  // Cicla entre os modos de repetição
  const cycleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === 'off') return 'all';
      if (prev === 'all') return 'one';
      return 'off';
    });
  };

  // Actualiza barra e contadores em tempo real
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
      }
    };
    const onLoadedMetadata = () => setDuration(audio.duration);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
    };
  }, []);

  // Troca de música
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = musicas[currentSong].src;
    setCurrentTime(0);
    setDuration(0);
    setProgress(0);
    if (isPlaying) audio.play();
  }, [currentSong]);

  // Aplica modo de repetição 'one' ao elemento audio
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = repeatMode === 'one';
  }, [repeatMode]);

  // Limpa pausa da música de fundo ao desmontar
  useEffect(() => {
    return () => {
      if (isPlaying) resumeBg();
    };
  }, []);

  const nextSong = useCallback(() => {
    setCurrentSong((prev) => (prev + 1) % musicas.length);
  }, []);

  const prevSong = () => setCurrentSong((prev) => (prev - 1 + musicas.length) % musicas.length);

  const handleEnded = useCallback(() => {
    if (repeatMode === 'one') return; // audio.loop trata disso
    if (repeatMode === 'all') {
      nextSong();
    } else {
      // off: avança mas para no fim da lista
      if (currentSong < musicas.length - 1) {
        nextSong();
      } else {
        setIsPlaying(false);
        resumeBg();
      }
    }
  }, [repeatMode, currentSong, nextSong, resumeBg]);

  useGSAP(() => {
    if (!sectionRef.current) return;
    const items = sectionRef.current.querySelectorAll('.playlist-item');
    gsap.fromTo(
      items,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      }
    );
  }, { scope: sectionRef });

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      resumeBg();
    } else {
      audio.play();
      setIsPlaying(true);
      pauseBg();
    }
  };

  const selectSong = (index: number) => {
    if (!isPlaying) {
      pauseBg();
      setIsPlaying(true);
    }
    setCurrentSong(index);
  };

  // Clique na barra de progresso para saltar
  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    const bar = progressBarRef.current;
    if (!audio || !bar || !audio.duration) return;
    const rect = bar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    audio.currentTime = ratio * audio.duration;
  };

  // Cor e ícone do botão de repetição
  const repeatColor = repeatMode !== 'off' ? '#D4A853' : '#8A8498';
  const RepeatIcon = repeatMode === 'one' ? Repeat1 : Repeat;

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-screen px-6 py-24 flex items-center"
      style={{ background: '#12121A' }}
    >
      <audio ref={audioRef} src={musicas[0].src} onEnded={handleEnded} />

      <div className="max-w-xl mx-auto w-full">
        <h2 className="font-display text-3xl md:text-4xl font-medium text-[#D4A853] text-center mb-12">
          Músicas Que Me Fazem Lembrar de Ti
        </h2>

        <div
          className="rounded-2xl p-6 md:p-8 mb-8"
          style={{
            background: '#1A1A25',
            border: '1px solid rgba(212, 168, 83, 0.15)',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.4)',
          }}
        >
          <div className="w-48 h-48 md:w-64 md:h-64 mx-auto mb-6 rounded-xl overflow-hidden"
            style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)' }}>
            <img
              src="/assets/playlist-cover.jpg"
              alt="Capa da Playlist"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="text-center mb-6">
            <h3 className="font-body text-lg md:text-xl font-medium text-[#F5F0E8]">
              {musicas[currentSong].titulo}
            </h3>
            <p className="font-body text-sm text-[#8A8498]">
              {musicas[currentSong].artista}
            </p>
          </div>

          {/* Barra de progresso clicável */}
          <div
            ref={progressBarRef}
            onClick={handleProgressClick}
            className="w-full h-2 rounded-full mb-2 cursor-pointer group"
            style={{ background: 'rgba(212, 168, 83, 0.2)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300 relative"
              style={{ width: `${progress}%`, background: '#D4A853' }}
            >
              {/* bolinha no fim da barra */}
              <span
                className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#D4A853] shadow opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </div>

          {/* Contador de tempo */}
          <div className="flex justify-between mb-6">
            <span className="font-body text-xs text-[#8A8498]">{formatTime(currentTime)}</span>
            <span className="font-body text-xs text-[#8A8498]">{formatTime(duration)}</span>
          </div>

          {/* Controlos */}
          <div className="flex items-center justify-center gap-6">
            {/* Botão de repetição */}
            <button
              onClick={cycleRepeat}
              title={
                repeatMode === 'off' ? 'Repetição desligada'
                : repeatMode === 'all' ? 'Repetir todas'
                : 'Repetir uma'
              }
              className="relative flex items-center justify-center w-8 h-8 transition-all duration-200 hover:scale-110"
            >
              <RepeatIcon className="w-5 h-5" style={{ color: repeatColor }} />
              {/* badge para indicar modo activo */}
              {repeatMode !== 'off' && (
                <span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#D4A853]"
                />
              )}
            </button>

            <button onClick={prevSong} className="text-[#D4A853] hover:text-[#E8C878] transition-colors">
              <SkipBack className="w-6 h-6" />
            </button>

            <button
              onClick={togglePlay}
              className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-[#D4A853] text-[#D4A853] hover:border-[#E8C878] hover:text-[#E8C878] hover:scale-105 transition-all"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </button>

            <button onClick={nextSong} className="text-[#D4A853] hover:text-[#E8C878] transition-colors">
              <SkipForward className="w-6 h-6" />
            </button>

            {/* Espaço vazio para equilibrar o layout (mesmo tamanho do botão repeat) */}
            <div className="w-8 h-8" />
          </div>

          {/* Legenda do modo de repetição */}
          <p className="text-center font-body text-xs mt-3" style={{ color: repeatColor }}>
            {repeatMode === 'off' && <span className="text-[#8A8498]">Sem repetição</span>}
            {repeatMode === 'all' && 'Repetir todas as músicas'}
            {repeatMode === 'one' && 'Repetir esta música'}
          </p>
        </div>

        <div className="space-y-1">
          {musicas.map((song, index) => (
            <button
              key={song.id}
              onClick={() => selectSong(index)}
              className={`playlist-item w-full flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 hover:bg-[rgba(212,168,83,0.05)] ${
                currentSong === index ? 'bg-[rgba(212,168,83,0.08)]' : ''
              }`}
            >
              <span className="font-body text-sm text-[#8A8498] w-6 text-left">
                {currentSong === index && isPlaying ? (
                  <Music className="w-4 h-4 text-[#D4A853] animate-pulse" />
                ) : (
                  index + 1
                )}
              </span>
              <div className="flex-1 text-left">
                <p className={`font-body text-sm font-medium ${currentSong === index ? 'text-[#D4A853]' : 'text-[#F5F0E8]'}`}>
                  {song.titulo}
                </p>
                <p className="font-body text-xs text-[#8A8498]">{song.artista}</p>
              </div>
              <span className="font-body text-sm text-[#8A8498]">{song.duracao}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
