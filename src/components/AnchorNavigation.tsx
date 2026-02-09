import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface NavItem {
  id: string;
  label: string;
}

const navItems: NavItem[] = [
  { id: 'hero', label: 'Início' },
  { id: 'quotes', label: 'Citações' },
  { id: 'reflections', label: 'Reflexões' },
  { id: 'about', label: 'Conceito' },
  { id: 'manifestos', label: 'Mandamentos' },
  { id: 'dossies', label: 'Dossiês' },
  { id: 'hidra', label: 'Hidra' },
  { id: 'ecos', label: 'Ecos' },
  { id: 'nao-existe-entrada', label: 'Entrada' },
  { id: 'community', label: 'Comunidade' },
];

const AnchorNavigation = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Mostrar navegação após scroll inicial
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    // Detectar seção ativa
    const handleSectionDetection = () => {
      const sections = navItems.map(item => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section.element) {
          const offsetTop = section.element.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    // Throttle scroll handler
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          handleSectionDetection();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();
    handleSectionDetection();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Não renderizar em mobile (muito intrusivo) ou quando não visível
  if (!isVisible) return null;

  return (
    <nav
      className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-2"
      aria-label="Navegação por seções"
    >
      {/* Linha conectora */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-border/20" />

      {navItems.map((item, index) => {
        const isActive = activeSection === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={cn(
              "group relative flex items-center gap-3 transition-all duration-300",
              isActive ? "opacity-100" : "opacity-50 hover:opacity-80"
            )}
            aria-label={`Ir para ${item.label}`}
            aria-current={isActive ? 'true' : undefined}
          >
            {/* Indicador de ponto */}
            <span
              className={cn(
                "relative z-10 w-2.5 h-2.5 rounded-full border-2 transition-all duration-300",
                isActive
                  ? "bg-accent border-accent scale-125"
                  : "bg-background border-muted-foreground/30 group-hover:border-accent/50"
              )}
            />

            {/* Label - aparece no hover */}
            <span
              className={cn(
                "absolute left-6 whitespace-nowrap font-mono text-xs uppercase tracking-widest transition-all duration-300",
                "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0",
                isActive ? "text-accent" : "text-muted-foreground"
              )}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default AnchorNavigation;
