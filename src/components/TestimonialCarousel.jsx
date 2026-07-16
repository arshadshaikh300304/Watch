import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Magnetic from './Magnetic';

const TESTIMONIALS = [
  {
    quote: "The mechanical calibration of their chronograph is simply outstanding. It has become the crown jewel of my horology collection.",
    author: "Sir Thomas Sterling",
    location: "London, UK",
    status: "Elite Collector",
  },
  {
    quote: "Watch&Co. represents the pinnacle of modern luxury watch allocation. The white-glove courier delivery was absolutely flawless.",
    author: "Lady Genevieve Vartian",
    location: "Geneva, Switzerland",
    status: "Heritage Member",
  },
  {
    quote: "Authentic craftsmanship and verified calibers. Their private showcases offer rare models you cannot acquire anywhere else.",
    author: "Dr. Kenji Takahashi",
    location: "Tokyo, Japan",
    status: "Vacheron Connoisseur",
  },
];

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [index]);

  const current = TESTIMONIALS[index];

  // Variants for slide, scale, blur transition
  const variants = {
    enter: (dir) => ({
      x: dir > 0 ? 80 : -80,
      opacity: 0,
      scale: 0.9,
      filter: 'blur(10px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        x: { type: 'spring', stiffness: 220, damping: 22 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 },
        filter: { duration: 0.4 },
      },
    },
    exit: (dir) => ({
      x: dir > 0 ? -80 : 80,
      opacity: 0,
      scale: 0.9,
      filter: 'blur(10px)',
      transition: {
        x: { type: 'spring', stiffness: 220, damping: 22 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
        filter: { duration: 0.3 },
      },
    }),
  };

  return (
    <section
      style={{
        padding: '8rem 8%',
        backgroundColor: '#030303',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        position: 'relative',
        zIndex: 5,
        overflow: 'hidden',
      }}
    >
      {/* Background radial glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '500px',
          height: '250px',
          background: 'radial-gradient(circle, rgba(197, 168, 128, 0.05) 0%, transparent 70%)',
          filter: 'blur(30px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2.5rem', alignItems: 'center' }}>
        <Quote size={40} style={{ color: 'var(--accent-gold)', opacity: 0.4 }} />

        {/* Carousel Slider */}
        <div style={{ width: '100%', position: 'relative', minHeight: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={index}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                padding: '3rem 2.5rem',
                boxShadow: '0 20px 45px rgba(0,0,0,0.6), var(--gold-glow)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              {/* Rating */}
              <div style={{ display: 'flex', gap: '0.2rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="var(--accent-gold)" stroke="none" />
                ))}
              </div>

              {/* Quote */}
              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.4rem)',
                  fontFamily: 'var(--font-serif)',
                  lineHeight: 1.6,
                  color: '#fff',
                  fontStyle: 'italic',
                  textAlign: 'center',
                  fontWeight: 300,
                }}
              >
                "{current.quote}"
              </p>

              {/* Author */}
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ color: 'var(--accent-gold-light)', fontSize: '1rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  {current.author}
                </h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', marginTop: '0.2rem' }}>
                  {current.status} — {current.location}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', zIndex: 10 }}>
          <Magnetic range={25}>
            <button
              onClick={handlePrev}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.06)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
                e.currentTarget.style.color = 'var(--bg-primary)';
                e.currentTarget.style.borderColor = 'var(--accent-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
              }}
            >
              <ChevronLeft size={20} />
            </button>
          </Magnetic>

          {/* Dots Indicator */}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > index ? 1 : -1);
                  setIndex(i);
                }}
                style={{
                  width: i === index ? '24px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: i === index ? 'var(--accent-gold)' : 'rgba(255,255,255,0.15)',
                  transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            ))}
          </div>

          <Magnetic range={25}>
            <button
              onClick={handleNext}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid rgba(255,255,255,0.06)',
                backgroundColor: 'rgba(255,255,255,0.02)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
                e.currentTarget.style.color = 'var(--bg-primary)';
                e.currentTarget.style.borderColor = 'var(--accent-gold)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
              }}
            >
              <ChevronRight size={20} />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
