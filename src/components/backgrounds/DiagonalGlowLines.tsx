import { useEffect, useRef } from 'react';

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  width: number;
  laneIndex: number;
}

const DiagonalGlowLines = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const ANGLE = Math.PI / 4; // Fixed 45 degrees - all parallel
    const LANE_COUNT = 40; // Number of parallel lanes
    const STAR_COUNT = 35;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const stars: ShootingStar[] = [];
    
    const createStar = (laneIndex?: number): ShootingStar => {
      const lane = laneIndex !== undefined ? laneIndex : Math.floor(Math.random() * LANE_COUNT);
      const laneSpacing = (canvas.width + canvas.height) / LANE_COUNT;
      const laneOffset = lane * laneSpacing;
      
      return {
        x: -100 + laneOffset,
        y: -50 - Math.random() * 200,
        length: 60 + Math.random() * 100,
        speed: 1 + Math.random() * 1.5, // Slower speed
        opacity: 0.2 + Math.random() * 0.4,
        width: 0.5 + Math.random() * 1.5,
        laneIndex: lane,
      };
    };

    const initStars = () => {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        const star = createStar();
        // Spread initial positions along their lane
        const progress = Math.random();
        star.x += Math.cos(ANGLE) * (canvas.width + canvas.height) * progress;
        star.y += Math.sin(ANGLE) * (canvas.width + canvas.height) * progress;
        stars.push(star);
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      stars.forEach((star, index) => {
        // Calculate end point based on fixed angle and length
        const endX = star.x + Math.cos(ANGLE) * star.length;
        const endY = star.y + Math.sin(ANGLE) * star.length;
        
        // Simple gradient without glow
        const gradient = ctx.createLinearGradient(star.x, star.y, endX, endY);
        gradient.addColorStop(0, 'transparent');
        gradient.addColorStop(0.5, `rgba(0, 255, 136, ${star.opacity * 0.3})`);
        gradient.addColorStop(1, `rgba(0, 255, 136, ${star.opacity})`);

        ctx.beginPath();
        ctx.strokeStyle = gradient;
        ctx.lineWidth = star.width;
        ctx.lineCap = 'round';
        
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Simple head point - no glow
        ctx.beginPath();
        ctx.fillStyle = `rgba(0, 255, 136, ${star.opacity})`;
        ctx.arc(endX, endY, star.width * 0.8, 0, Math.PI * 2);
        ctx.fill();

        // Animate position - parallel movement
        star.x += Math.cos(ANGLE) * star.speed;
        star.y += Math.sin(ANGLE) * star.speed;

        // Reset when off screen - maintain same lane
        if (star.y > canvas.height + 100 || star.x > canvas.width + 200) {
          stars[index] = createStar(star.laneIndex);
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    resize();
    initStars();
    draw();

    const handleResize = () => {
      resize();
      initStars();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
};

export default DiagonalGlowLines;
