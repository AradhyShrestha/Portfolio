'use client';

import { useEffect, useRef } from 'react';

export default function ClickSpark({
  sparkColor = '#ffffff',
  sparkSize = 10,
  sparkRadius = 18,
  sparkCount = 8,
  duration = 400,
  extraScale = 1,
  children,
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;

      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    let animationId = null;

    window.addEventListener('resize', resize);

    const handleClick = (e) => {
      if (prefersReducedMotion) return;

      const now = performance.now();

      for (let i = 0; i < sparkCount; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / sparkCount,
          startTime: now,
        });
      }

      const maxSparks = sparkCount * 32;
      if (sparksRef.current.length > maxSparks) {
        sparksRef.current = sparksRef.current.slice(-maxSparks);
      }

      if (animationId === null) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const animate = (time) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = time - spark.startTime;

        if (elapsed >= duration) {
          return false;
        }

        const progress = elapsed / duration;

        // ease-out
        const eased = progress * (2 - progress);

        const distance =
          eased * sparkRadius * extraScale;

        const lineLength =
          sparkSize * (1 - eased);

        const x1 =
          spark.x +
          Math.cos(spark.angle) * distance;

        const y1 =
          spark.y +
          Math.sin(spark.angle) * distance;

        const x2 =
          spark.x +
          Math.cos(spark.angle) *
            (distance + lineLength);

        const y2 =
          spark.y +
          Math.sin(spark.angle) *
            (distance + lineLength);

        ctx.beginPath();

        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);

        ctx.strokeStyle = sparkColor;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';

        ctx.stroke();

        return true;
      });

      animationId =
        sparksRef.current.length > 0
          ? requestAnimationFrame(animate)
          : null;
    };

    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('click', handleClick);
      if (animationId !== null) cancelAnimationFrame(animationId);
    };
  }, [
    sparkColor,
    sparkSize,
    sparkRadius,
    sparkCount,
    duration,
    extraScale,
  ]);

  return (
    <>
      {children}

      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-20"
      />
    </>
  );
}