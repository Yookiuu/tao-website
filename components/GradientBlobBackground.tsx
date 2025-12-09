
import React, { useEffect, useRef } from 'react';

const GradientBlobBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    // Mouse state
    let mouse = { x: width / 2, y: height / 2 };
    let currentMouse = { x: width / 2, y: height / 2 };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();

    // Configuration
    const blobCount = 7;
    const colors = [
      { r: 41, g: 151, b: 255 },  // Apple Blue
      { r: 175, g: 82, b: 222 },  // Apple Purple
      { r: 90, g: 200, b: 250 },  // Apple Cyan
      { r: 48, g: 209, b: 88 },   // Apple Green (subtle)
      { r: 255, g: 45, b: 85 },   // Apple Pink (added for variety/pop)
    ];

    class Blob {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      color: { r: number, g: number, b: number };
      angle: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 2.0; // Slightly reduced speed for softness
        this.vy = (Math.random() - 0.5) * 2.0;
        this.radius = Math.random() * 300 + 200; 
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.angle = Math.random() * Math.PI * 2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Soft bounce off edges with margin
        if (this.x < -this.radius) this.x = width + this.radius;
        if (this.x > width + this.radius) this.x = -this.radius;
        if (this.y < -this.radius) this.y = height + this.radius;
        if (this.y > height + this.radius) this.y = -this.radius;
        
        // Stronger sine wave wobble
        this.angle += 0.01; // Slower wobble
        this.x += Math.sin(this.angle) * 1.0;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
        
        // Reduced alpha for softer, less intense look
        gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.45)`);
        gradient.addColorStop(0.5, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0.2)`);
        gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const blobs: Blob[] = [];
    for (let i = 0; i < blobCount; i++) {
      blobs.push(new Blob());
    }

    const animate = () => {
      if (!ctx) return;
      
      // Responsive mouse follow
      currentMouse.x += (mouse.x - currentMouse.x) * 0.05; // Smoother lag
      currentMouse.y += (mouse.y - currentMouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);
      
      // Use screen blend mode for glowing effect
      ctx.globalCompositeOperation = 'screen';

      // Draw background blobs
      blobs.forEach(blob => {
        blob.update();
        blob.draw();
      });

      // Draw User Interaction Blob (The "Light")
      const mouseRadius = 600;
      const mouseGradient = ctx.createRadialGradient(currentMouse.x, currentMouse.y, 0, currentMouse.x, currentMouse.y, mouseRadius);
      // Weaker mouse light
      mouseGradient.addColorStop(0, 'rgba(255, 255, 255, 0.12)'); 
      mouseGradient.addColorStop(0.4, 'rgba(41, 151, 255, 0.08)');
      mouseGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.beginPath();
      ctx.fillStyle = mouseGradient;
      ctx.arc(currentMouse.x, currentMouse.y, mouseRadius, 0, Math.PI * 2);
      ctx.fill();

      // Reset composite operation
      ctx.globalCompositeOperation = 'source-over';
      
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-black">
        {/* The Canvas draws the raw gradients */}
        <canvas
            ref={canvasRef}
            className="absolute top-0 left-0 w-full h-full opacity-100"
        />
        
        {/* Increased blur for softer "cotton" look */}
        <div className="absolute inset-0 backdrop-blur-[80px] z-0"></div>
    </div>
  );
};

export default GradientBlobBackground;
