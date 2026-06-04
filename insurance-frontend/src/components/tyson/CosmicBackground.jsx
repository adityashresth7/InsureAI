import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';

const CosmicBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Stars
    const stars = [];
    for (let i = 0; i < 200; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 1.5,
        opacity: Math.random(),
        speed: Math.random() * 0.3 + 0.1,
      });
    }

    let animationId;
    const animate = () => {
      ctx.fillStyle = 'rgba(5, 8, 22, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw stars
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Twinkle effect
        star.opacity += star.speed * (Math.random() > 0.5 ? 1 : -1);
        if (star.opacity <= 0 || star.opacity >= 1) {
          star.speed *= -1;
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Canvas for stars */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }}
      />

      {/* Nebula gradient blobs */}
      <Box
        sx={{
          position: 'fixed',
          top: '-10%',
          left: '-10%',
          width: '60%',
          height: '60%',
          background: 'radial-gradient(circle, rgba(20, 244, 255, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
          zIndex: 1,
          animation: 'float 20s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translate(0, 0)' },
            '50%': { transform: 'translate(100px, 100px)' },
          },
        }}
      />

      <Box
        sx={{
          position: 'fixed',
          bottom: '-10%',
          right: '-10%',
          width: '50%',
          height: '50%',
          background: 'radial-gradient(circle, rgba(255, 46, 147, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
          zIndex: 1,
          animation: 'float 25s ease-in-out infinite reverse',
        }}
      />

      <Box
        sx={{
          position: 'fixed',
          top: '40%',
          right: '10%',
          width: '40%',
          height: '40%',
          background: 'radial-gradient(circle, rgba(123, 97, 255, 0.12) 0%, transparent 70%)',
          filter: 'blur(90px)',
          zIndex: 1,
          animation: 'float 30s ease-in-out infinite',
        }}
      />
    </>
  );
};

export default CosmicBackground;
