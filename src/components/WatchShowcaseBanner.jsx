import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import showcaseImg from '../assets/showcase_watches.png';
import waveImg from '../assets/wave_watch.png';

function BannerSegment({ image, title, desc, category, align = 'left', theme }) {
  const ref = useRef(null);

  // Track the scroll of this segment
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax shifts
  const y = useTransform(scrollYProgress, [0, 1], [-80, 80]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.08]);

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        height: '80vh',
        minHeight: '520px',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '3rem 8%',
      }}
    >
      {/* Parallax Image */}
      <motion.div
        style={{
          position: 'absolute',
          top: '-20%',
          left: 0,
          width: '100%',
          height: '140%',
          backgroundImage: `url(${image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y,
          scale,
        }}
      />

      {/* Restrained border fades */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, var(--bg-primary) 0%, transparent 10%, transparent 90%, var(--bg-primary) 100%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      {/* Side-positioned card to prevent blocking the watches in the center */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'relative',
          zIndex: 2,
          backgroundColor: theme === 'dark' ? 'rgba(9, 10, 9, 0.75)' : 'rgba(255, 255, 255, 0.75)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--border-color)',
          borderRadius: '8px',
          padding: '1.8rem 2.2rem',
          maxWidth: '380px',
          textAlign: 'left',
          marginLeft: align === 'left' ? '0' : 'auto',
          marginRight: align === 'right' ? '0' : 'auto',
          boxShadow: '0 20px 45px rgba(0,0,0,0.3)',
        }}
      >
        <span
          style={{
            fontSize: '0.65rem',
            letterSpacing: '0.25em',
            color: 'var(--accent-gold)',
            textTransform: 'uppercase',
            fontWeight: 700,
            display: 'block',
            marginBottom: '0.4rem',
          }}
        >
          {category}
        </span>
        <h3
          style={{
            fontSize: '1.35rem',
            color: 'var(--text-primary)',
            textTransform: 'uppercase',
            marginBottom: '0.7rem',
            fontFamily: 'var(--font-serif)',
          }}
        >
          {title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
          {desc}
        </p>
      </motion.div>
    </div>
  );
}

export default function WatchShowcaseBanner({ theme }) {
  return (
    <section style={{ backgroundColor: 'var(--bg-primary)', position: 'relative', zIndex: 5 }}>
      {/* Title Divider */}
      <div style={{ padding: '6rem 8% 3rem 8%', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.1rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
          Tested Realms
        </h2>
        <h3 style={{ fontSize: 'clamp(2rem, 3.5vw, 3.2rem)', color: 'var(--text-primary)', textTransform: 'uppercase' }}>
          Instruments of Conquest
        </h3>
      </div>

      {/* Segment 1: Terrestrial Showcase */}
      <BannerSegment
        image={showcaseImg}
        category="01 / Expedition & Field"
        title="Terrestrial Caliber"
        desc="Calibrated to survive rigorous mountain climbing, shock-heavy terrain, and extreme temperature fluctuations."
        align="left"
        theme={theme}
      />

      {/* Segment 2: Wave Diver Showcase */}
      <BannerSegment
        image={waveImg}
        category="02 / Marine & Aquatic"
        title="Deep-Sea Hydro-Grip"
        desc="Equipped with heavy water-resistant seals and a highly visible luminescent dial to command the deep ocean waves."
        align="right"
        theme={theme}
      />
    </section>
  );
}
