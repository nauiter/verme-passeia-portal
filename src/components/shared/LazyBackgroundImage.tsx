import { useRef, useState, useEffect, ReactNode, CSSProperties } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface LazyBackgroundImageProps {
  src: string;
  mobileSrc?: string;
  className?: string;
  children?: ReactNode;
  alt?: string;
  style?: CSSProperties;
}

const LazyBackgroundImage = ({ 
  src, 
  mobileSrc,
  className = '', 
  children,
  alt = 'Background image',
  style = {}
}: LazyBackgroundImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [backgroundImage, setBackgroundImage] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);
  const isInView = useIntersectionObserver(containerRef, { 
    threshold: 0.01, 
    rootMargin: '150px' 
  });

  useEffect(() => {
    if (isInView && !backgroundImage) {
      // Em telas pequenas usa a versão leve da imagem
      const useMobile =
        !!mobileSrc &&
        typeof window !== 'undefined' &&
        window.matchMedia('(max-width: 800px)').matches;
      const chosen = useMobile ? (mobileSrc as string) : src;
      // Preload a imagem antes de definir como background
      const img = new Image();
      img.src = chosen;
      img.onload = () => {
        setBackgroundImage(chosen);
        setIsLoaded(true);
      };
    }
  }, [isInView, src, mobileSrc, backgroundImage]);

  return (
    <div
      ref={containerRef}
      className={`${className} transition-opacity duration-700 ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
      style={{
        ...style,
        ...(backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {})
      }}
      role="img"
      aria-label={alt}
    >
      {children}
    </div>
  );
};

export default LazyBackgroundImage;
