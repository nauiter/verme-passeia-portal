import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import {
  createParticles,
  drawSootShape,
  getParticleStyle,
  noise,
} from '@/lib/particles';

const MOUSE_RADIUS = 120; // Raio de influência do mouse

const FloatingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Se prefere movimento reduzido, não renderizar partículas
    if (prefersReducedMotion) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    const particles = createParticles(canvas.width, canvas.height);

    // Sistema de vento
    let windForce = 0;
    let windChangeTime = Date.now();
    const windChangeInterval = 3000 + Math.random() * 4000; // Muda a cada 3-7 segundos

    // Mouse tracking para interação
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    let animationFrameId: number;
    let time = 0;
    let lastFrameTime = Date.now();
    let isHealthy = true;

    // Auto-recuperação: se a animação parar (ex.: aba suspensa e o frame
    // pendente for perdido), reinicia o loop.
    const healthCheck = () => {
      const now = Date.now();
      const timeSinceLastFrame = now - lastFrameTime;

      if (timeSinceLastFrame > 2000 && isHealthy) {
        isHealthy = false;

        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }

        if (canvas && ctx && canvas.width > 0 && canvas.height > 0) {
          isHealthy = true;
          animationFrameId = requestAnimationFrame(animate);
        }
      } else if (timeSinceLastFrame <= 500 && !isHealthy) {
        isHealthy = true;
      }
    };

    const healthCheckInterval = setInterval(healthCheck, 3000);

    const animate = () => {
      lastFrameTime = Date.now();
      time += 0.01;

      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Sistema de rajadas de vento
      const now = Date.now();
      if (now - windChangeTime > windChangeInterval) {
        windChangeTime = now;
        // Rajada ocasional (30% de chance)
        if (Math.random() < 0.3) {
          windForce = (Math.random() * 0.8 + 0.4) * (Math.random() < 0.5 ? 1 : -1); // -1.2 a 1.2
        } else {
          // Vento calmo
          windForce = 0;
        }
      }

      // Desenhar vinheta de fuligem nas bordas
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        Math.min(canvas.width, canvas.height) * 0.3,
        canvas.width / 2,
        canvas.height / 2,
        Math.max(canvas.width, canvas.height) * 0.7
      );
      gradient.addColorStop(0, 'rgba(0, 0, 0, 0)');
      gradient.addColorStop(0.6, 'rgba(20, 20, 20, 0.15)');
      gradient.addColorStop(1, 'rgba(15, 15, 15, 0.35)');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        // Turbulência orgânica usando ruído
        const turbulenceX = (noise(particle.noiseOffsetX + time, particle.noiseOffsetY) - 0.5) * 0.3;
        const turbulenceY = (noise(particle.noiseOffsetY + time, particle.noiseOffsetX) - 0.5) * 0.15;

        // Interação com mouse - repulsão suave
        const dx = particle.x - mouseX;
        const dy = particle.y - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        let mouseForceX = 0;
        let mouseForceY = 0;

        if (distance < MOUSE_RADIUS && distance > 0) {
          const force = ((MOUSE_RADIUS - distance) / MOUSE_RADIUS) * 0.8 * particle.depth;
          mouseForceX = (dx / distance) * force;
          mouseForceY = (dy / distance) * force;
        }

        // Update position - fuligem cai suavemente + vento + turbulência + mouse
        particle.x += particle.speedX + (windForce * 0.5 * particle.depth) + turbulenceX + mouseForceX;
        particle.y += particle.speedY + turbulenceY + mouseForceY;
        particle.rotation += particle.rotationSpeed;

        // Wrap around screen
        if (particle.x < -10) particle.x = canvas.width + 10;
        if (particle.x > canvas.width + 10) particle.x = -10;
        // Fuligem retorna ao topo quando cai muito
        if (particle.y > canvas.height + 10) {
          particle.y = -10;
          particle.x = Math.random() * canvas.width;
        }

        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rotation);

        const { fillStyle, shadow } = getParticleStyle(particle, time);
        if (shadow) {
          ctx.shadowColor = shadow.color;
          ctx.shadowBlur = shadow.blur;
        }
        ctx.fillStyle = fillStyle;

        // Desenha forma baseada em hash da posição inicial
        const shapeIndex = Math.abs(Math.floor(particle.noiseOffsetX * 3) % 3);
        drawSootShape(ctx, particle, shapeIndex);

        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      clearInterval(healthCheckInterval);
      window.removeEventListener('resize', setCanvasSize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  // Não renderizar nada se preferir movimento reduzido
  if (prefersReducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ mixBlendMode: 'normal', opacity: 0.6, zIndex: 99999 }}
      aria-hidden="true"
    />
  );
};

export default FloatingParticles;
