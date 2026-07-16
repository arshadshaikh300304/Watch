import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import watchHeritageImg from '../assets/watch_heritage.png';
import watchSportImg from '../assets/watch_sport.png';
import heroWatchImg from '../assets/hero_watch.png';
import { ArrowRight, Compass, ShieldCheck, Sparkles } from 'lucide-react';
import Magnetic from './Magnetic';

const COLLECTIONS = [
  {
    title: 'The Gold Chronograph',
    subtitle: 'PRECISION ENGINEERING',
    desc: 'Uncompromising timing mechanisms calibrated to 1/1000th of a second. Crafted for high-performance collectors.',
    icon: Sparkles,
    image: heroWatchImg,
    tag: 'Caliber 4130',
    color: 'rgba(0, 79, 48, 0.16)',
  },
  {
    title: 'The Heritage Selection',
    subtitle: 'ARTISANAL HERITAGE',
    desc: 'Hand-sewn alligator straps combined with 18k rose gold casings. A quiet tribute to traditional horology.',
    icon: Compass,
    image: watchHeritageImg,
    tag: 'Caliber 240 Q',
    color: 'rgba(194, 160, 93, 0.15)',
  },
  {
    title: 'The Sports Calibers',
    subtitle: 'TACTICAL RESISTANCE',
    desc: 'Matte carbon fiber casing and high-frequency movement. Built to endure extreme magnetic and pressure elements.',
    icon: ShieldCheck,
    image: watchSportImg,
    tag: 'Caliber MT5602',
    color: 'rgba(0, 79, 48, 0.1)',
  },
];

function Card({ collection, index, totalCards, theme }) {
  const containerRef = useRef(null);

  // Track scroll position of this card's container block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Calculate scaling down and fading for stacking effect
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.93 - (totalCards - index) * 0.01]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const filter = useTransform(scrollYProgress, [0, 1], ['blur(0px)', 'blur(4px)']);

  const Icon = collection.icon;

  return (
    <div
      ref={containerRef}
      className="sticky-card"
      style={{
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{
          scale,
          opacity,
          filter,
          transformOrigin: 'top center',
          width: '100%',
          height: '100%',
        }}
      >
        <motion.div
          className="sticky-card-content"
          whileHover="hovered"
          initial="rest"
          animate="rest"
          style={{
            border: '1px solid var(--border-color)',
            background: theme === 'dark'
              ? 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(5, 5, 5, 0.98) 100%)'
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(240, 240, 240, 0.98) 100%)',
          }}
        >
          {/* Card glow element */}
          <div
            className="sticky-card-glow"
            style={{
              background: `radial-gradient(circle, ${collection.color} 0%, transparent 70%)`,
            }}
          />

          {/* Left Description info */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              textAlign: 'left',
              gap: '1.2rem',
              zIndex: 2,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <Icon size={18} style={{ color: 'var(--accent-gold)' }} />
              <span
                style={{
                  fontSize: '0.75rem',
                  letterSpacing: '0.3em',
                  color: 'var(--accent-gold-light)',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                }}
              >
                {collection.subtitle}
              </span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 3rem)',
                lineHeight: 1.1,
                textTransform: 'uppercase',
                color: 'var(--text-primary)',
              }}
            >
              {collection.title}
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
              {collection.desc}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', marginTop: '1rem' }}>
              <span
                style={{
                  fontSize: '0.8rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-color)',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '4px',
                }}
              >
                {collection.tag}
              </span>
              <Magnetic range={25}>
                <button
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--accent-gold)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}
                >
                  Acquire Details
                  <motion.div
                    variants={{
                      rest: { x: 0 },
                      hovered: { x: 6 },
                    }}
                    transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </button>
              </Magnetic>
            </div>
          </div>

          {/* Right image display */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2,
            }}
          >
            <motion.div
              variants={{
                rest: { scale: 0.95, rotate: 0 },
                hovered: { scale: 1.05, rotate: -2, y: -8 },
              }}
              transition={{ type: 'spring', stiffness: 120, damping: 15 }}
              style={{
                width: '80%',
                maxHeight: '90%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={collection.image}
                alt={collection.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.5))',
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function StickyStackingSection({ theme }) {
  const containerRef = useRef(null);

  return (
    <section
      ref={containerRef}
      className="sticky-stack-container"
      style={{
        paddingBottom: '12rem',
      }}
      id="collections-stack"
    >
      <div style={{ padding: '8rem 8% 2rem 8%', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.1rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
          Maison Showrooms
        </h2>
        <h3 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)', color: 'var(--text-primary)', textTransform: 'uppercase', marginBottom: '2rem' }}>
          Signature Curations
        </h3>
      </div>
      <div>
        {COLLECTIONS.map((col, idx) => (
          <Card key={idx} collection={col} index={idx} totalCards={COLLECTIONS.length} theme={theme} />
        ))}
      </div>
    </section>
  );
}
