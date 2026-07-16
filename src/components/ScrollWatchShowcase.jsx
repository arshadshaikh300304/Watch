import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import watchRoyalImg from '../assets/watch_royal.png';

export default function ScrollWatchShowcase() {
  const containerRef = useRef(null);

  // Track scroll progress of this container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Map scroll progress to 3D transforms
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [15, -15, 15]);
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 360, 720]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.15, 0.85]);
  const z = useTransform(scrollYProgress, [0, 0.5, 1], [0, 150, 0]);

  // Background color shifts subtly (charcoal -> deep copper -> steel blue -> charcoal)
  const background = useTransform(
    scrollYProgress,
    [0, 0.35, 0.7, 1],
    [
      'radial-gradient(circle at center, #100f0d 0%, #050505 100%)',
      'radial-gradient(circle at center, #1a150e 0%, #050505 100%)',
      'radial-gradient(circle at center, #0a111a 0%, #050505 100%)',
      'radial-gradient(circle at center, #100f0d 0%, #050505 100%)',
    ]
  );

  // Lens glare reflection moves across the face
  const glareX = useTransform(scrollYProgress, [0, 1], [-50, 150]);
  const glareY = useTransform(scrollYProgress, [0, 1], [-50, 150]);

  // Glow pulse intensity
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.3, 1]);
  const glowOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.6, 0.3]);

  // Content opacity values at specific scroll keyframes
  const opacity1 = useTransform(scrollYProgress, [0, 0.2, 0.4], [0, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.2, 0.4], [30, 0, -30]);

  const opacity2 = useTransform(scrollYProgress, [0.35, 0.55, 0.75], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.35, 0.55, 0.75], [30, 0, -30]);

  const opacity3 = useTransform(scrollYProgress, [0.7, 0.85, 0.95], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.7, 0.85, 0.95], [30, 0, -30]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        height: '300vh', // scroll length
        zIndex: 5,
      }}
    >
      {/* Sticky full-screen view */}
      <motion.div
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          right: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background,
          overflow: 'hidden',
        }}
      >
        {/* Soft Background Pulse Ring */}
        <motion.div
          style={{
            position: 'absolute',
            width: '450px',
            height: '450px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.15) 0%, transparent 70%)',
            filter: 'blur(30px)',
            pointerEvents: 'none',
            scale: glowScale,
            opacity: glowOpacity,
            zIndex: 1,
          }}
        />

        {/* Center rotating watch element */}
        <motion.div
          style={{
            perspective: 1500,
            transformStyle: 'preserve-3d',
            zIndex: 3,
            scale,
            rotateX,
            rotateY,
            z,
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '380px',
              height: '380px',
              cursor: 'grab',
            }}
          >
            <img
              src={watchRoyalImg}
              alt="Scroll Royal Watch"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 25px 45px rgba(0,0,0,0.75))',
              }}
            />

            {/* Simulated lens glare */}
            <div
              style={{
                position: 'absolute',
                top: '12%',
                left: '12%',
                width: '76%',
                height: '76%',
                borderRadius: '50%',
                overflow: 'hidden',
                pointerEvents: 'none',
                transform: 'translate3d(0,0,10px)',
              }}
            >
              <motion.div
                style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0) 35%, rgba(255, 255, 255, 0.16) 50%, rgba(255, 255, 255, 0) 65%)',
                  x: useTransform(glareX, (v) => `${v}%`),
                  y: useTransform(glareY, (v) => `${v}%`),
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Floating Side Info Text Cards (Keyframe Reveals) */}
        <div
          style={{
            position: 'absolute',
            width: '100%',
            maxWidth: '1200px',
            padding: '0 8%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pointerEvents: 'none',
            zIndex: 4,
          }}
        >
          {/* Card 1: Left Top */}
          <motion.div
            style={{
              position: 'absolute',
              left: '8%',
              top: '25%',
              maxWidth: '300px',
              opacity: opacity1,
              y: y1,
              textAlign: 'left',
            }}
          >
            <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              01 / MASTER PIECE
            </h4>
            <h3 style={{ color: '#fff', fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              Steel Caliber
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              CNC milled premium steel casing containing 318 independent gears and hand-decorated Geneva stripes.
            </p>
          </motion.div>

          {/* Card 2: Right Center */}
          <motion.div
            style={{
              position: 'absolute',
              right: '8%',
              top: '42%',
              maxWidth: '300px',
              opacity: opacity2,
              y: y2,
              textAlign: 'left',
            }}
          >
            <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              02 / COMPLIANCE
            </h4>
            <h3 style={{ color: '#fff', fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              Tourbillon Balance
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              A rotating escapement cage offsets the pulling force of gravity, maximizing accuracy across positions.
            </p>
          </motion.div>

          {/* Card 3: Left Bottom */}
          <motion.div
            style={{
              position: 'absolute',
              left: '8%',
              bottom: '22%',
              maxWidth: '300px',
              opacity: opacity3,
              y: y3,
              textAlign: 'left',
            }}
          >
            <h4 style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              03 / ENDURANCE
            </h4>
            <h3 style={{ color: '#fff', fontSize: '1.8rem', textTransform: 'uppercase', marginBottom: '0.8rem' }}>
              Waterproof Chamber
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              Double hermetic sealing provides secure pressure resistance up to 300 meters deep in marine environments.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
