
import React, { useEffect, useRef } from 'react';

const JellyfishBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    
    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Mouse state for subtle interaction (very minimal)
    let targetRotationY = 0;
    let rotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetRotationY = (e.clientX - width / 2) * 0.00005;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Config
    const numFins = 40; // Increased density for smoother look
    const finResolution = 60; 
    let time = 0;

    // Helper: Rotate point in 3D
    const rotate = (x: number, y: number, z: number, pitch: number, yaw: number) => {
      // Rotate around X (Pitch)
      let cos = Math.cos(pitch);
      let sin = Math.sin(pitch);
      let y1 = y * cos - z * sin;
      let z1 = y * sin + z * cos;

      // Rotate around Y (Yaw)
      cos = Math.cos(yaw);
      sin = Math.sin(yaw);
      let x2 = x * cos - z1 * sin;
      let z2 = x * sin + z1 * cos;

      return { x: x2, y: y1, z: z2 };
    };

    // Helper: Project 3D to 2D
    const project = (x: number, y: number, z: number) => {
      const perspective = 800;
      const scale = perspective / (perspective + z + 200); // Camera offset
      return {
        x: width / 2 + x * scale,
        y: height / 2 + y * scale,
        scale: scale,
        depth: z
      };
    };

    const animate = () => {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      
      // Enable additive blending for glowing "hologram" effect
      ctx.globalCompositeOperation = 'screen';
      
      time += 0.008; // Very slow, organic movement

      // Smooth rotation update
      rotationY += (targetRotationY - rotationY) * 0.05;
      
      // Auto rotate
      const autoRotateY = time * 0.15; 
      const totalYaw = autoRotateY + rotationY;

      const fins = [];

      for (let i = 0; i < numFins; i++) {
        // Distribute fins in a full circle, but we draw "planes" through the center
        // A plane at angle theta corresponds to one "slice"
        const finAngle = (i / numFins) * Math.PI; // 0 to PI covers the sphere with planes
        
        const vertices = [];
        const baseRadius = Math.min(width, height) * 0.28;
        
        // Construct the fin shape (Outline)
        for (let j = 0; j <= finResolution; j++) {
          // Normalized height from -1 to 1 (Top to Bottom)
          const v = (j / finResolution) * 2 - 1; 
          
          // Base shape: Sphere-ish
          let radius = Math.sqrt(1 - v * v) * baseRadius;

          // Organic Deformation 1: Vertical Wave (The "ribs")
          // Adds subtle variation along the edge
          const verticalNoise = Math.sin(v * 4 + time * 1.2) * 12;
          
          // Organic Deformation 2: Breathing
          // The whole shape expands and contracts slowly
          const breathing = Math.sin(time * 0.6) * 18;
          
          // Organic Deformation 3: Asymmetry
          // Different fins have slightly different radii
          const asymmetry = Math.sin(finAngle * 4 + time * 0.3) * 15;

          radius += verticalNoise + breathing + asymmetry;
          if (radius < 0) radius = 0;

          // Compute 3D coords for this edge of the plane
          // A vertical plane passing through origin at angle `finAngle`
          const x = radius * Math.cos(finAngle);
          const z = radius * Math.sin(finAngle);
          const y = v * baseRadius * 1.4; // Slight vertical stretch

          vertices.push({ x, y, z });
        }

        // Mirror vertices to form the complete loop (the back side of the slice)
        const fullLoop = [...vertices];
        for (let j = finResolution; j >= 0; j--) {
            const p = vertices[j];
            fullLoop.push({ x: -p.x, y: p.y, z: -p.z });
        }

        // Project
        const projectedPoints = fullLoop.map(p => {
            // Apply constant tilt (Pitch) for better viewing angle
            const r = rotate(p.x, p.y, p.z, 0.4, totalYaw);
            return project(r.x, r.y, r.z);
        });

        // Calculate Depth for sorting
        const avgDepth = projectedPoints.reduce((sum, p) => sum + p.depth, 0) / projectedPoints.length;

        // Lighting / Shading
        // Determine the normal of the plane (rotated)
        const nx = Math.cos(finAngle);
        const nz = Math.sin(finAngle);
        const rotatedNormal = rotate(nx, 0, nz, 0.4, totalYaw);
        
        const lightDir = { x: 0.5, y: -0.5, z: -1 }; // Directional light
        const dot = Math.abs(rotatedNormal.x * lightDir.x + rotatedNormal.z * lightDir.z); 
        
        // Base color (Deep Pink / Magenta / Purple)
        // H: 300-340 range
        const hue = 315 + Math.sin(time * 0.2 + i * 0.1) * 15; 
        
        // Lightness varies by angle to create the "ribbed" definition
        // Brighter highlights due to 'screen' blend mode
        const lightness = 30 + dot * 40; 
        const opacity = 0.4; // Lower opacity for stacking/glow effect

        fins.push({
            points: projectedPoints,
            depth: avgDepth,
            color: `hsla(${hue}, 80%, ${lightness}%, ${opacity})`
        });
      }

      // Sort by depth (Painter's Algorithm) - draw furthest first
      fins.sort((a, b) => b.depth - a.depth);

      // Draw
      fins.forEach(fin => {
        ctx.beginPath();
        fin.points.forEach((p, index) => {
            if (index === 0) ctx.moveTo(p.x, p.y);
            else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
        
        // Create gradient for the fill to simulate inner glow
        // Note: Simple fill with screen blend is often enough for this look
        ctx.fillStyle = fin.color;
        ctx.fill();
      });
      
      // Reset composite operation for other renders if necessary (though this canvas is standalone)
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
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-black"
    />
  );
};

export default JellyfishBackground;
