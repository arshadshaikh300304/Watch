import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import heroWatchImg from '../assets/hero_watch.png';
import Magnetic from './Magnetic';

export default function Hero({ onExploreClick }) {
  const containerRef = useRef(null);
  
  // Motion values for mouse coordinates (-1 to 1 range relative to center)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for rotation and translation
  const springConfig = { stiffness: 100, damping: 20, mass: 0.8 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-20, 20]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
  const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), springConfig);
  
  // Shadow scales down when watch moves higher
  const shadowScale = useSpring(useTransform(mouseY, [-0.5, 0.5], [0.85, 1.1]), springConfig);
  const shadowOpacity = useSpring(useTransform(mouseY, [-0.5, 0.5], [0.3, 0.6]), springConfig);

  // Glare reflection positions
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-30, 130]), springConfig);
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-30, 130]), springConfig);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top, width, height } = containerRef.current.getBoundingClientRect();
    // Normalize coordinates to [-0.5, 0.5]
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '0 8%',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
        paddingTop: '90px'
      }}
    >
      {/* Background Soft Glows */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.15) 0%, transparent 70%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 1
        }}
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '4rem',
          alignItems: 'center',
          width: '100%',
          zIndex: 2
        }}
        className="hero-grid-responsive"
      >
        {/* Left Content (Text Reveal) */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: '0.85rem',
              letterSpacing: '0.35em',
              color: 'var(--accent-gold)',
              fontWeight: 600,
              textTransform: 'uppercase'
            }}
          >
            Maison de l'Horlogerie
          </motion.div>
          
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 30, filter: 'blur(5px)' },
              visible: { opacity: 1, y: 0, filter: 'blur(0px)' }
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(3rem, 5vw, 5.2rem)',
              lineHeight: 1.05,
              textTransform: 'uppercase',
              color: '#fff'
            }}
          >
            Precision <br />
            <span className="gold-text-gradient">Inherited</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: '1rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.6,
              maxWidth: '480px'
            }}
          >
            Discover our collection of rare, masterfully calibrated calibers. Engineering excellence meets centuries-old artisanal finishing.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginTop: '1.5rem', display: 'flex', gap: '1.5rem' }}
          >
            <Magnetic range={35}>
              <button
                onClick={onExploreClick}
                style={{
                  padding: '1.2rem 2.8rem',
                  backgroundColor: 'var(--accent-gold)',
                  color: 'var(--bg-primary)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  borderRadius: '4px',
                  boxShadow: 'var(--gold-glow)',
                  transition: 'background-color 0.3s, transform 0.1s'
                }}
                className="interactive-hover"
              >
                Explore Boutique
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right Content (Interactive Float Watch Showcase) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '500px'
          }}
        >
          {/* Pulsing Backlight glow */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.4, 0.6, 0.4]
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              position: 'absolute',
              width: '320px',
              height: '320px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.2) 0%, transparent 70%)',
              filter: 'blur(20px)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Floater & Mouse-Tilter container */}
          <motion.div
            animate={{
              y: [0, -18, 0]
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            style={{
              perspective: 1200,
              zIndex: 2,
              x: translateX,
              y: translateY,
              rotateX: rotateX,
              rotateY: rotateY
            }}
          >
            {/* Watch Card Wrapper with scale on hover */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              style={{
                position: 'relative',
                width: '320px',
                height: '320px',
                transformStyle: 'preserve-3d',
                cursor: 'pointer'
              }}
            >
              {/* Watch Glass Shadow / Bezel rotation effect */}
              <img
                src={heroWatchImg}
                alt="Watch&Co. Gold Chronograph"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 15px 35px rgba(0,0,0,0.65))',
                  transform: 'translate3d(0, 0, 40px)',
                  willChange: 'transform'
                }}
              />

              {/* Lens glare reflection moving with mouse */}
              <div
                style={{
                  position: 'absolute',
                  top: '15%',
                  left: '15%',
                  width: '70%',
                  height: '70%',
                  borderRadius: '50%',
                  overflow: 'hidden',
                  pointerEvents: 'none',
                  transform: 'translate3d(0, 0, 45px)',
                  zIndex: 3
                }}
              >
                <motion.div
                  style={{
                    position: 'absolute',
                    top: '-50%',
                    left: '-50%',
                    width: '200%',
                    height: '200%',
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0) 30%, rgba(255, 255, 255, 0.15) 50%, rgba(255, 255, 255, 0) 70%)',
                    x: useTransform(glareX, (val) => `${val}%`),
                    y: useTransform(glareY, (val) => `${val}%`)
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Floating Shadow Below */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: '10%',
              width: '200px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.75)',
              filter: 'blur(8px)',
              scale: shadowScale,
              opacity: shadowOpacity,
              zIndex: 1
            }}
          />
        </motion.div>
      </div>

      {/* CSS adjustments */}
      <style>{`
        @media (max-width: 900px) {
          .hero-grid-responsive {
            grid-template-columns: 1fr !important;
            text-align: center !important;
            gap: 2rem !important;
          }
          .hero-grid-responsive div {
            text-align: center !important;
            align-items: center !important;
          }
        }
      `}</style>
    </section>
  );
}
