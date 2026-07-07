// Lógica pura do sistema de partículas de fuligem (FloatingParticles).
// Mantida fora do componente para que criação, cores e formas possam ser
// lidas e ajustadas sem navegar pelo loop de animação.

export type SootColorType =
  | 'black'
  | 'darkGray'
  | 'gray'
  | 'lightGray'
  | 'brown'
  | 'darkBrown'
  | 'ash'
  | 'white'
  | 'ember';

export interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
  colorType: SootColorType;
  isEmber?: boolean; // Para partículas de brasa com brilho
  depth: number; // 0.3 (distante) a 1.0 (próximo) - para efeito parallax
  noiseOffsetX: number; // Offset para turbulência
  noiseOffsetY: number;
}

export interface ParticleStyle {
  fillStyle: string;
  shadow?: { color: string; blur: number };
}

// Função de ruído simplificada para turbulência
export const noise = (x: number, y: number) => {
  const sin = Math.sin(x * 0.01) * Math.cos(y * 0.01);
  return sin * 0.5 + 0.5; // Normaliza entre 0 e 1
};

const randomInt = (min: number, max: number) => Math.floor(Math.random() * (max - min)) + min;

// Distribuição realista de fuligem: pretos, cinzas, marrons e brancos
const pickSootColor = (): SootColorType => {
  const rand = Math.random();
  if (rand < 0.25) return 'black';
  if (rand < 0.40) return 'darkGray';
  if (rand < 0.55) return 'gray';
  if (rand < 0.65) return 'lightGray';
  if (rand < 0.78) return 'brown';
  if (rand < 0.88) return 'darkBrown';
  if (rand < 0.95) return 'ash';
  return 'white';
};

// Partículas das bordas são mais escuras - tons de fuligem queimada
const pickEdgeColor = (): SootColorType => {
  const rand = Math.random();
  if (rand < 0.35) return 'black';
  if (rand < 0.50) return 'darkBrown';
  if (rand < 0.65) return 'darkGray';
  if (rand < 0.80) return 'brown';
  if (rand < 0.90) return 'ash';
  return 'gray';
};

const createSootParticle = (width: number, height: number): Particle => {
  const depth = Math.random() * 0.7 + 0.3; // 0.3 (longe) a 1.0 (perto)
  const baseSize = Math.random() * 6.5 + 0.5;
  const size = baseSize * depth; // Partículas próximas são maiores
  const speedY = ((size / 4) * 0.6 + Math.random() * 0.25) * depth;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size,
    speedX: (Math.random() - 0.5) * 0.35 * depth,
    speedY,
    opacity: (Math.random() * 0.6 + 0.25) * depth,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.015,
    colorType: pickSootColor(),
    depth,
    noiseOffsetX: Math.random() * 1000,
    noiseOffsetY: Math.random() * 1000,
  };
};

const createEdgeParticle = (width: number, height: number): Particle => {
  const edge = Math.floor(Math.random() * 4); // 0=top, 1=right, 2=bottom, 3=left
  let x: number, y: number;

  switch (edge) {
    case 0: // top
      x = Math.random() * width;
      y = Math.random() * 150; // primeiros 150px
      break;
    case 1: // right
      x = width - Math.random() * 150;
      y = Math.random() * height;
      break;
    case 2: // bottom
      x = Math.random() * width;
      y = height - Math.random() * 150;
      break;
    default: // left
      x = Math.random() * 150;
      y = Math.random() * height;
  }

  const depth = Math.random() * 0.7 + 0.3;
  const baseSize = Math.random() * 7 + 1.2;
  const size = baseSize * depth;
  const speedY = ((size / 5) * 0.5 + Math.random() * 0.2) * depth;

  return {
    x,
    y,
    size,
    speedX: (Math.random() - 0.5) * 0.2 * depth,
    speedY,
    opacity: (Math.random() * 0.65 + 0.3) * depth,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.01,
    colorType: pickEdgeColor(),
    depth,
    noiseOffsetX: Math.random() * 1000,
    noiseOffsetY: Math.random() * 1000,
  };
};

const createEmberParticle = (width: number, height: number): Particle => {
  const depth = Math.random() * 0.5 + 0.5; // 0.5-1.0 (mais próximas para serem visíveis)
  const baseSize = Math.random() * 2.5 + 0.8; // Menores que fuligem
  const size = baseSize * depth;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size,
    speedX: (Math.random() - 0.5) * 0.4 * depth,
    speedY: -((Math.random() * 0.3 + 0.15) * depth), // Sobem levemente (ar quente)
    opacity: (Math.random() * 0.5 + 0.4) * depth,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: (Math.random() - 0.5) * 0.02,
    colorType: 'ember',
    depth,
    noiseOffsetX: Math.random() * 1000,
    noiseOffsetY: Math.random() * 1000,
    isEmber: true,
  };
};

// Densidades reduzidas para efeito sutil; telas pequenas recebem menos partículas
export const createParticles = (width: number, height: number): Particle[] => {
  const isSmallScreen = width < 768;
  const sootCount = isSmallScreen ? 45 : 80;
  const edgeCount = isSmallScreen ? 30 : 55;
  const emberCount = isSmallScreen ? 4 : 8;

  return [
    ...Array.from({ length: sootCount }, () => createSootParticle(width, height)),
    ...Array.from({ length: edgeCount }, () => createEdgeParticle(width, height)),
    ...Array.from({ length: emberCount }, () => createEmberParticle(width, height)),
  ];
};

// Cor de fuligem baseada no tipo - paleta realista de fuligem e cinzas.
// A variação aleatória por frame é intencional: dá cintilação às partículas.
export const getParticleStyle = (particle: Particle, time: number): ParticleStyle => {
  const baseOpacity = particle.opacity;

  switch (particle.colorType) {
    case 'black': {
      const val = randomInt(5, 25);
      return { fillStyle: `rgba(${val}, ${val}, ${val}, ${baseOpacity * 0.9})` };
    }
    case 'darkGray': {
      const val = randomInt(35, 65);
      return { fillStyle: `rgba(${val}, ${val}, ${val}, ${baseOpacity * 0.85})` };
    }
    case 'gray': {
      const val = randomInt(90, 130);
      return { fillStyle: `rgba(${val}, ${val}, ${val}, ${baseOpacity * 0.8})` };
    }
    case 'lightGray': {
      const val = randomInt(150, 190);
      return { fillStyle: `rgba(${val}, ${val}, ${val}, ${baseOpacity * 0.7})` };
    }
    case 'brown': {
      // Marrom fuligem - tons terrosos
      const r = randomInt(60, 90);
      const g = randomInt(40, 60);
      const b = randomInt(25, 40);
      return { fillStyle: `rgba(${r}, ${g}, ${b}, ${baseOpacity * 0.85})` };
    }
    case 'darkBrown': {
      // Marrom escuro queimado
      const r = randomInt(35, 60);
      const g = randomInt(20, 35);
      const b = randomInt(10, 20);
      return { fillStyle: `rgba(${r}, ${g}, ${b}, ${baseOpacity * 0.9})` };
    }
    case 'ash': {
      // Cinza amarelado/bege - como cinzas reais
      const r = randomInt(130, 160);
      const g = randomInt(120, 145);
      const b = randomInt(100, 120);
      return { fillStyle: `rgba(${r}, ${g}, ${b}, ${baseOpacity * 0.75})` };
    }
    case 'ember': {
      // Brasa com brilho alaranjado pulsante
      const pulse = Math.sin(time * 3 + particle.noiseOffsetX) * 0.3 + 0.7;
      const r = randomInt(200, 240);
      const g = randomInt(80, 130);
      const b = randomInt(10, 40);
      return {
        fillStyle: `rgba(${r}, ${g}, ${b}, ${baseOpacity * pulse})`,
        shadow: {
          color: `rgba(255, 120, 30, ${baseOpacity * 0.6 * pulse})`,
          blur: particle.size * 4,
        },
      };
    }
    case 'white':
    default: {
      const val = randomInt(210, 240);
      return { fillStyle: `rgba(${val}, ${val}, ${val}, ${baseOpacity * 0.6})` };
    }
  }
};

// Desenha a forma da partícula (já transladada/rotacionada no contexto)
export const drawSootShape = (
  ctx: CanvasRenderingContext2D,
  particle: Particle,
  shapeIndex: number
) => {
  ctx.beginPath();

  switch (shapeIndex) {
    case 0: // Círculo irregular
      ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
      break;
    case 1: // Forma alongada
      ctx.ellipse(0, 0, particle.size, particle.size * 1.5, 0, 0, Math.PI * 2);
      break;
    case 2: // Forma irregular triangular
      ctx.moveTo(0, -particle.size);
      ctx.lineTo(particle.size * 0.7, particle.size * 0.3);
      ctx.lineTo(-particle.size * 0.5, particle.size * 0.5);
      ctx.closePath();
      break;
  }

  ctx.fill();
};
