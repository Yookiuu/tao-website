
import React, { useEffect, useRef } from 'react';

const GeometricParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // alpha: false often gives a slight perf boost as browser doesn't need to handle transparency with page background
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // --- Configuration ---
    const particleCount = 6000;
    const baseEase = 0.05; // Formation speed
    const perspective = 800;
    const boundaryX = width * 2.5;
    const boundaryY = height * 2.5;
    const boundaryZ = 5000;

    // Defines the flowing color spectrum for 'random' mode
    // Red, Orange, Yellow, Green, Cyan, White, then cycle back
    const spectrum = [
      { r: 255, g: 59, b: 48 },  // Red
      { r: 255, g: 149, b: 10 },  // Orange
      { r: 255, g: 204, b: 0 },   // Yellow
      { r: 50, g: 215, b: 75 },  // Green
      { r: 100, g: 210, b: 255 }, // Cyan
      { r: 255, g: 255, b: 255 }, // White (Glow core)
      { r: 255, g: 59, b: 48 }   // Loop back to Red for smooth lerp
    ];

    // Palettes for shapes
    const palettes = {
      random: ['#ff3b30', '#ff9500', '#ffcc00', '#28cd41', '#55bef0', '#ffffff'], // Colorful Spectrum
      sphere: ['#5ac8fa', '#ffffff', '#b3e5fc', '#007aff'], // Icy Blue
      cube: ['#d055f2', '#ffffff', '#e6b3fe', '#8e5af2'], // Neon Purple
      pyramid: ['#ff5c7c', '#ffffff', '#ff9eaa', '#ff375f'], // Neon Pink
      disc: ['#ffd60a', '#ffffff', '#ffe580', '#ffb340'], // Solar Gold
      ring: ['#32d74b', '#ffffff', '#85eebb', '#66d4cf'], // Acid Green/Cyan
      mobius: ['#d158d6', '#ff2d55', '#ffffff', '#5856d6'], // Hyper Pop
      klein: ['#0a84ff', '#30d158', '#ffffff', '#5ac8fa'], // Ocean
      blackhole: ['#ff453a', '#ff9f0a', '#ffffff', '#ffb340'], // Inferno
    };

    // State
    type Shape = 'random' | 'sphere' | 'cube' | 'pyramid' | 'disc' | 'ring' | 'mobius' | 'klein' | 'blackhole';
    let currentShape: Shape = 'random';
    let shapeRotation = { x: 0, y: 0 };
    let disperseTimeout: ReturnType<typeof setTimeout>;
    let time = 0; // Global time for color cycling

    const resizeCanvas = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // Helper: Hex to RGB
    const hexToRgb = (hex: string) => {
      const bigint = parseInt(hex.replace('#', ''), 16);
      return { r: (bigint >> 16) & 255, g: (bigint >> 8) & 255, b: bigint & 255 };
    }

    // Helper: Linear Interpolation
    const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t;

    // Particle Class
    class Particle {
      x: number; y: number; z: number;
      tx: number; ty: number; tz: number; // Targets for shape formation
      vx: number; vy: number; vz: number; // Velocities for drifting

      color: { r: number, g: number, b: number };
      targetColor: { r: number, g: number, b: number };
      size: number;

      constructor() {
        // Initial Position: Deep 3D Space
        this.x = (Math.random() - 0.5) * width * 5;
        this.y = (Math.random() - 0.5) * height * 5;
        this.z = (Math.random() - 0.5) * 5000;

        // Target defaults to current position (so they don't jump if we switched logic)
        this.tx = this.x; this.ty = this.y; this.tz = this.z;

        // Drift Velocity: Slightly increased speed for faster dispersion (from 0.5 to 1.2)
        this.vx = (Math.random() - 0.5) * 1.2;
        this.vy = (Math.random() - 0.5) * 1.2;
        this.vz = (Math.random() - 0.5) * 1.2;

        const randomHex = palettes.random[Math.floor(Math.random() * palettes.random.length)];
        this.color = hexToRgb(randomHex);
        this.targetColor = { ...this.color };

        // Reduced size variance: Range 1.5 to 3.0 (Difference is 1.5, down from 3.0)
        this.size = Math.random() * 1.5 + 1.5;
      }

      update(ease: number, isRandom: boolean, time: number) {
        if (isRandom) {
          // --- DRIFT MODE ---
          // Simply apply velocity
          this.x += this.vx;
          this.y += this.vy;
          this.z += this.vz;

          // Wrap around boundaries to keep density constant
          if (this.x > boundaryX) this.x -= boundaryX * 2;
          if (this.x < -boundaryX) this.x += boundaryX * 2;

          if (this.y > boundaryY) this.y -= boundaryY * 2;
          if (this.y < -boundaryY) this.y += boundaryY * 2;

          if (this.z > boundaryZ) this.z -= boundaryZ * 2;
          if (this.z < -boundaryZ) this.z += boundaryZ * 2;

          // --- COLOR SHIFTING IN DRIFT MODE ---
          // Cycle through the Spectrum: Red -> Orange -> Yellow -> Green -> Cyan -> White

          const colorSpeed = 0.003; // Speed of color change over time
          const spaceOffset = 0.0003; // Variation based on position (creates wave effect)

          // Calculate position in spectrum array (continuous float)
          // Use absolute values of x/y/z to create symmetrical patterns or just sum for organic waves
          const rawIndex = (time * colorSpeed + (this.x + this.y * 0.5 + this.z * 0.5) * spaceOffset);
          const spectrumIndex = Math.abs(rawIndex) % (spectrum.length - 1);

          const idx1 = Math.floor(spectrumIndex);
          const idx2 = (idx1 + 1); // safe because we modulo'd by length-1
          const t = spectrumIndex - idx1; // fractional part for lerp

          const c1 = spectrum[idx1];
          const c2 = spectrum[idx2];

          const targetR = lerp(c1.r, c2.r, t);
          const targetG = lerp(c1.g, c2.g, t);
          const targetB = lerp(c1.b, c2.b, t);

          // Interpolate current color towards the calculated spectral color
          this.color.r += (targetR - this.color.r) * 0.05;
          this.color.g += (targetG - this.color.g) * 0.05;
          this.color.b += (targetB - this.color.b) * 0.05;

        } else {
          // --- SHAPE MODE ---
          // Interpolate to target
          this.x += (this.tx - this.x) * ease;
          this.y += (this.ty - this.y) * ease;
          this.z += (this.tz - this.z) * ease;

          // Interpolate color to specific shape palette
          this.color.r += (this.targetColor.r - this.color.r) * 0.05;
          this.color.g += (this.targetColor.g - this.color.g) * 0.05;
          this.color.b += (this.targetColor.b - this.color.b) * 0.05;
        }
      }

      draw(cosX: number, sinX: number, cosY: number, sinY: number, isRandom: boolean) {
        if (!ctx) return;

        // 3D Rotation Matrix
        let y1 = this.y * cosX - this.z * sinX;
        let z1 = this.y * sinX + this.z * cosX;
        let x1 = this.x * cosY - z1 * sinY;
        let z2 = this.x * sinY + z1 * cosY;

        // Perspective Projection
        const dist = perspective + z2 + 1200;
        if (dist < 100) return; // Clipping

        let scale = perspective / dist;
        let x2d = width / 2 + x1 * scale;
        let y2d = height / 2 + y1 * scale;

        // Culling
        if (x2d < -50 || x2d > width + 50 || y2d < -50 || y2d > height + 50) return;

        // Brightness / Fog
        // Increase alpha multiplier slightly for 'random' mode to enhance glow
        const glowMultiplier = isRandom ? 5.0 : 4.0;
        const alpha = Math.min(1, scale * scale * glowMultiplier + 0.15);

        if (alpha < 0.05) return;

        // Optimization: Use integer values for colors
        const r = this.color.r | 0;
        const g = this.color.g | 0;
        const b = this.color.b | 0;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;

        const currentSize = this.size * scale;

        ctx.beginPath();
        ctx.arc(x2d, y2d, currentSize, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // --- Geometry Generators ---

    const updateColors = (paletteKey: keyof typeof palettes) => {
      const palette = palettes[paletteKey];
      particles.forEach(p => {
        const hex = palette[Math.floor(Math.random() * palette.length)];
        p.targetColor = hexToRgb(hex);
      });
    };

    // Note: setTargetRandom is no longer used for positioning, 
    // we just switch the state to 'random' and let physics take over.
    const setRandomPaletteOnly = () => {
      updateColors('random');
    };

    const setTargetSphere = (radius: number) => {
      updateColors('sphere');
      particles.forEach(p => {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const r = (Math.random() > 0.2 ? 1 : Math.random()) * radius;
        p.tx = r * Math.sin(phi) * Math.cos(theta);
        p.ty = r * Math.sin(phi) * Math.sin(theta);
        p.tz = r * Math.cos(phi);
      });
    };

    const setTargetCube = (size: number) => {
      updateColors('cube');
      particles.forEach(p => {
        const face = Math.floor(Math.random() * 6);
        const v1 = (Math.random() - 0.5) * size;
        const v2 = (Math.random() - 0.5) * size;
        const half = size / 2;
        if (Math.random() < 0.1) {
          p.tx = (Math.random() - 0.5) * size;
          p.ty = (Math.random() - 0.5) * size;
          p.tz = (Math.random() - 0.5) * size;
          return;
        }
        switch (face) {
          case 0: p.tx = half; p.ty = v1; p.tz = v2; break;
          case 1: p.tx = -half; p.ty = v1; p.tz = v2; break;
          case 2: p.tx = v1; p.ty = half; p.tz = v2; break;
          case 3: p.tx = v1; p.ty = -half; p.tz = v2; break;
          case 4: p.tx = v1; p.ty = v2; p.tz = half; break;
          case 5: p.tx = v1; p.ty = v2; p.tz = -half; break;
        }
      });
    };

    const setTargetPyramid = (size: number) => {
      updateColors('pyramid');
      const height = size * Math.sqrt(2 / 3);
      const v0 = { x: 0, y: -height / 2, z: 0 };
      const v1 = { x: 0, y: height / 2, z: size / Math.sqrt(3) };
      const v2 = { x: -size / 2, y: height / 2, z: -size / (2 * Math.sqrt(3)) };
      const v3 = { x: size / 2, y: height / 2, z: -size / (2 * Math.sqrt(3)) };
      const faces = [[v0, v1, v2], [v0, v2, v3], [v0, v3, v1], [v1, v3, v2]];
      particles.forEach(p => {
        const faceIdx = Math.floor(Math.random() * 4);
        const face = faces[faceIdx];
        let r1 = Math.random(), r2 = Math.random();
        if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }
        const r3 = 1 - r1 - r2;
        const scatter = (Math.random() - 0.5) * (size * 0.05);
        p.tx = (r1 * face[0].x + r2 * face[1].x + r3 * face[2].x) + scatter;
        p.ty = (r1 * face[0].y + r2 * face[1].y + r3 * face[2].y) + scatter;
        p.tz = (r1 * face[0].z + r2 * face[1].z + r3 * face[2].z) + scatter;
      });
    }

    const setTargetDisc = (radius: number) => {
      updateColors('disc');
      particles.forEach(p => {
        const angle = Math.random() * Math.PI * 2;
        const r = Math.pow(Math.random(), 0.8) * radius;
        const armOffset = Math.sin(r * 0.1) * 0.5;
        p.tx = r * Math.cos(angle + armOffset);
        p.ty = (Math.random() - 0.5) * (radius * 0.05) * (1 + r / radius);
        p.tz = r * Math.sin(angle + armOffset);
      });
    }

    const setTargetRing = (radius: number) => {
      updateColors('ring');
      particles.forEach(p => {
        const angle = Math.random() * Math.PI * 2;
        const thickness = radius * 0.2;
        const r = radius + (Math.random() - 0.5) * thickness;
        p.tx = r * Math.cos(angle);
        p.ty = r * Math.sin(angle);
        p.tz = (Math.random() - 0.5) * thickness;
      });
    }

    const setTargetMobius = (scale: number) => {
      updateColors('mobius');
      particles.forEach(p => {
        const u = Math.random() * Math.PI * 2;
        const v = (Math.random() * 2) - 1;
        p.tx = scale * (1 + v / 2 * Math.cos(u / 2)) * Math.cos(u);
        p.ty = scale * (1 + v / 2 * Math.cos(u / 2)) * Math.sin(u);
        p.tz = scale * (v / 2 * Math.sin(u / 2));
      });
    }

    const setTargetKlein = (scale: number) => {
      updateColors('klein');
      particles.forEach(p => {
        const u = Math.random() * Math.PI;
        const v = Math.random() * Math.PI * 2;
        const x = (scale) * (Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v)) * Math.cos(u);
        const y = (scale) * (Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v)) * Math.sin(u);
        const z = (scale) * (Math.sin(u / 2) * Math.sin(v) + Math.cos(u / 2) * Math.sin(2 * v));
        p.tx = x * 2;
        p.ty = y * 2;
        p.tz = z * 2;
      });
    }

    const setTargetBlackHole = (scale: number) => {
      updateColors('blackhole');
      particles.forEach(p => {
        const choice = Math.random();
        if (choice > 0.2) {
          const angle = Math.random() * Math.PI * 2;
          const r = scale * (0.8 + Math.random() * 3.5);
          const spiral = r * 0.5;
          p.tx = r * Math.cos(angle + spiral);
          p.ty = (Math.random() - 0.5) * (r * 0.1);
          p.tz = r * Math.sin(angle + spiral);
        } else {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos((Math.random() * 2) - 1);
          const r = scale * 0.5;
          p.tx = r * Math.sin(phi) * Math.cos(theta);
          p.ty = r * Math.sin(phi) * Math.sin(theta);
          p.tz = r * Math.cos(phi);
        }
      });
    }

    // Interaction Cycle
    const shapes: Shape[] = ['sphere', 'cube', 'pyramid', 'disc', 'ring', 'mobius', 'klein', 'blackhole'];
    let shapeIndex = -1;

    const handleInteraction = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // --- FILTER LOGIC START ---
      const isInteractive =
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.cursor-pointer') ||
        target.closest('[role="button"]');

      const isContentSection =
        target.closest('#works') ||
        target.closest('#experience') ||
        target.closest('#contact') ||
        target.closest('#about');

      if (isInteractive || isContentSection) {
        return;
      }
      // --- FILTER LOGIC END ---

      shapeIndex = (shapeIndex + 1) % shapes.length;
      currentShape = shapes[shapeIndex];
      shapeRotation = { x: 0, y: 0 };
      const size = Math.min(width, height) * 0.85;

      switch (currentShape) {
        case 'sphere': setTargetSphere(size); break;
        case 'cube': setTargetCube(size * 1.2); break;
        case 'pyramid': setTargetPyramid(size * 1.5); break;
        case 'disc': setTargetDisc(size * 1.5); break;
        case 'ring': setTargetRing(size * 1.2); break;
        case 'mobius': setTargetMobius(size * 0.8); break;
        case 'klein': setTargetKlein(size * 0.6); break;
        case 'blackhole': setTargetBlackHole(size * 0.7); break;
        default: setRandomPaletteOnly(); break;
      }

      if (disperseTimeout) clearTimeout(disperseTimeout);

      // Auto disperse after 10 seconds
      // Auto disperse after 10 seconds
      disperseTimeout = setTimeout(() => {
        // Bake the current rotation into the particles so they don't snap back
        const rx = currentShape === 'random' ? 0 : shapeRotation.x;
        const ry = shapeRotation.y;
        const cosX = Math.cos(rx);
        const sinX = Math.sin(rx);
        const cosY = Math.cos(ry);
        const sinY = Math.sin(ry);

        particles.forEach(p => {
          // Apply the same rotation logic as in draw()
          let y1 = p.y * cosX - p.z * sinX;
          let z1 = p.y * sinX + p.z * cosX; // Intermediate Z
          let x1 = p.x * cosY - z1 * sinY;
          let z2 = p.x * sinY + z1 * cosY;  // Final Z

          // Update particle position to the visual world position
          p.x = x1;
          p.y = y1;
          p.z = z2;

          // Reset target to current to ensure smooth drift transition start
          p.tx = x1; p.ty = y1; p.tz = z2;
        });

        // Reset rotation as it is now baked into the positions
        shapeRotation = { x: 0, y: 0 };

        currentShape = 'random';
        setRandomPaletteOnly(); // Just change color target, movement becomes drift
        shapeIndex = -1;
      }, 10000);
    };

    window.addEventListener('click', handleInteraction);

    // Initial State: Random Drift
    setRandomPaletteOnly();

    // Animation Loop
    const animate = () => {
      if (!ctx) return;

      time += 1; // Increment time for color cycle

      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      // Additive blending for glow effect
      ctx.globalCompositeOperation = 'lighter';

      // Shape Rotation
      if (currentShape !== 'random') {
        if (currentShape === 'blackhole') {
          shapeRotation.x = 0.5;
          shapeRotation.y += 0.002; // Slower for blackhole
        } else if (currentShape === 'klein') {
          shapeRotation.x += 0.001;
          shapeRotation.y += 0.002; // Slower for klein
        } else if (currentShape === 'disc') {
          shapeRotation.x = 0.5;
          shapeRotation.y += 0.01;
        } else {
          // Default for others
          shapeRotation.x += 0.003;
          shapeRotation.y += 0.005;
        }
      } else {
        // Even slower rotation in drift mode
        shapeRotation.y += 0.0002;
      }

      const rx = currentShape === 'random' ? 0 : shapeRotation.x;
      const ry = shapeRotation.y;
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);

      const isRandom = currentShape === 'random';

      for (let i = 0; i < particleCount; i++) {
        const p = particles[i];
        p.update(baseEase, isRandom, time);
        p.draw(cosX, sinX, cosY, sinY, isRandom);
      }

      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('click', handleInteraction);
      cancelAnimationFrame(animId);
      if (disperseTimeout) clearTimeout(disperseTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 bg-black"
    />
  );
};

export default GeometricParticleBackground;
