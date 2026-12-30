import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { useLanguage } from "@/contexts/LanguageContext";

// Páginas onde o controle flutuante atrapalha conteúdo que ocupa o mesmo
// canto da tela (ex.: o resultado da calculadora). A música em si continua
// tocando, só o controle visual some nessas rotas.
const ROTAS_SEM_CONTROLE_VISIVEL = ["/calculadora"];

const BackgroundMusic = () => {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const esconderControle = ROTAS_SEM_CONTROLE_VISIVEL.includes(pathname);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(40);
  const [isAudioLoaded, setIsAudioLoaded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasInteractedRef = useRef(false);

  // Lazy load do áudio - carrega apenas após primeira interação
  useEffect(() => {
    const loadAudio = () => {
      if (!isAudioLoaded && !hasInteractedRef.current) {
        hasInteractedRef.current = true;
        setIsAudioLoaded(true);
      }
    };

    const events = ['click', 'keydown', 'touchstart', 'scroll'];
    events.forEach(event => {
      document.addEventListener(event, loadAudio, { once: true, passive: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, loadAudio);
      });
    };
  }, [isAudioLoaded]);

  // Reproduzir áudio após carregamento
  useEffect(() => {
    if (!isAudioLoaded) return;
    
    const audio = audioRef.current;
    if (!audio) return;

    // Set initial volume
    audio.volume = volume / 100;

    // Tentar reproduzir após carregamento
    const playAudio = async () => {
      try {
        await audio.play();
      } catch (error) {
        if (import.meta.env.DEV) console.log('[BackgroundMusic] Autoplay bloqueado, aguardando interação');
      }
    };

    // 'canplay' dispara assim que há buffer suficiente para começar a
    // tocar, sem esperar o download completo do arquivo (relevante em
    // conexões móveis mais lentas).
    audio.addEventListener('canplay', playAudio, { once: true });

    return () => {
      if (audio) {
        audio.pause();
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, [isAudioLoaded]);

  const toggleMute = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    // Clear any existing fade interval
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }

    if (isMuted) {
      // Unmute with fade in
      const targetVolume = volume / 100;
      audio.volume = 0;
      audio.muted = false;
      setIsMuted(false);
      
      // If paused, play it
      if (audio.paused) {
        await audio.play();
      }
      
      // Fade in
      let currentVolume = 0;
      fadeIntervalRef.current = setInterval(() => {
        if (currentVolume < targetVolume) {
          currentVolume += 0.05;
          audio.volume = Math.min(currentVolume, targetVolume);
        } else {
          if (fadeIntervalRef.current) {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
        }
      }, 50);
    } else {
      // Fade out then mute
      let currentVolume = audio.volume;
      fadeIntervalRef.current = setInterval(() => {
        if (currentVolume > 0) {
          currentVolume -= 0.05;
          audio.volume = Math.max(currentVolume, 0);
        } else {
          audio.muted = true;
          setIsMuted(true);
          if (fadeIntervalRef.current) {
            clearInterval(fadeIntervalRef.current);
            fadeIntervalRef.current = null;
          }
        }
      }, 50);
    }
  };

  const handleVolumeChange = (newValue: number[]) => {
    const audio = audioRef.current;
    if (!audio) return;

    const newVolume = newValue[0];
    setVolume(newVolume);
    
    if (!isMuted) {
      audio.volume = newVolume / 100;
    }
  };

  return (
    <>
      {/* Áudio carregado apenas após interação do usuário */}
      {isAudioLoaded && (
        <audio
          ref={audioRef}
          loop
          preload="auto"
        >
          <source src="/audio/main-theme.webm" type="audio/webm" />
        </audio>
      )}

      <div className={`fixed bottom-8 right-8 z-50 flex items-center gap-3 animate-fade-in ${esconderControle ? "hidden" : ""}`}>
        {/* Volume Slider */}
        <div className="bg-background/80 backdrop-blur-sm border border-border/20 rounded-md px-4 py-3 transition-all duration-300 hover:bg-background/90 hover:border-border/30">
          <Slider
            value={[volume]}
            onValueChange={handleVolumeChange}
            min={0}
            max={100}
            step={1}
            className="w-24"
            disabled={isMuted || !isAudioLoaded}
          />
        </div>

        {/* Mute/Unmute Button */}
        <Button
          onClick={toggleMute}
          variant="outline"
          size="icon"
          className="bg-background/80 backdrop-blur-sm border-border/20 hover:border-border/30 hover:bg-background/90 transition-all duration-300"
          aria-label={isMuted ? t("music.unmute") : t("music.mute")}
        >
          {isMuted || !isAudioLoaded ? (
            <VolumeX className="h-5 w-5 text-muted-foreground" />
          ) : (
            <Volume2 className="h-5 w-5 text-foreground" />
          )}
        </Button>
      </div>
    </>
  );
};

export default BackgroundMusic;
