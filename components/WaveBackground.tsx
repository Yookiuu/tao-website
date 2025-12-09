
import React, { useEffect, useRef } from 'react';

const WaveBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let frame = 0;
    
    // Mouse state with smooth damping
    let mouse = { x: width / 2, y: height / 2 };
    let targetMouse = { x: width / 2, y: height / 2 };

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = e.clientX;
      targetMouse.y = e.clientY;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();

    // Wave configuration: Apple-style colors (Blue, Purple, Cyan, White)
    const waves = [
      { frequency: 0.003, amplitude: 60, speed: 0.015, color: 'rgba(41, 151, 255, 0.4)', thickness: 2 }, // Blue
      { frequency: 0.005, amplitude: 40, speed: 0.025, color: 'rgba(168, 85, 247, 0.3)', thickness: 1.5 }, // Purple
      { frequency: 0.002, amplitude: 90, speed: 0.01, color: 'rgba(255, 255, 255, 0.15)', thickness: 1 }, // White/Silver
      { frequency: 0.004, amplitude: 50, speed: 0.03, color: 'rgba(34, 211, 238, 0.3)', thickness: 2 }, // Cyan
      { frequency: 0.006, amplitude: 30, speed: 0.02, color: 'rgba(41, 151, 255, 0.2)', thickness: 3 }, // Faint Blue
    ];

    const animate = () => {
      if (!ctx) return;
      
      // Smooth mouse movement interpolation
      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);
      
      // Use 'screen' or 'lighter' blend mode for the "glowing light" effect
      ctx.globalCompositeOperation = 'screen'; 
      
      frame++;
      const centerY = height / 2;
      
      waves.forEach((wave, i) => {
        ctx.beginPath();
        // Start from left
        ctx.moveTo(0, centerY);
        
        // Draw the wave point by point
        for (let x = 0; x < width; x += 5) {
          // 1. Base Sine Wave Motion
          // x * freq: spatial frequency
          // frame * speed: animation over time
          // i * 100: phase offset between different colored waves
          const sine = Math.sin(x * wave.frequency + frame * wave.speed + i);
          
          // 2. Interaction - Tilt
          // The entire wave plane tilts slightly towards mouse Y
          const tilt = (mouse.y - centerY) * 0.0002 * (x - width/2); 

          // 3. Interaction - Resonance/Attraction
          // Calculate distance to mouse X to create local disturbance
          const distX = Math.abs(x - mouse.x);
          const range = 300; // Effect radius
          const interaction = Math.max(0, (range - distX) / range);
          
          // The wave "swells" or vibrates more near the mouse
          const activeAmp = interaction * 40 * Math.sin(frame * 0.1 + x * 0.05);
          
          // 4. Follow Y slightly (magnetic pull)
          const pull = interaction * (mouse.y - centerY) * 0.3;

          // Combine all factors
          const y = centerY + 
                    sine * wave.amplitude + 
                    tilt + 
                    activeAmp + 
                    pull;

          ctx.lineTo(x, y);
        }
        
        ctx.strokeStyle = wave.color;
        ctx.lineWidth = wave.thickness;
        // Soft round line caps
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      });
      
      // Reset blend mode
      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-80"
    />
  );
};

export default WaveBackground;
