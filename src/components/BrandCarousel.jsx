import { useState } from 'react';
import { Compass, Sparkles, Star, Award, Shield, Cpu, RefreshCw, Compass as Clock } from 'lucide-react';

const BRANDS = [
  { name: 'Rolex', icon: Award, tag: 'Crown Calibers' },
  { name: 'Patek Philippe', icon: Compass, tag: 'Grand Complications' },
  { name: 'Audemars Piguet', icon: Sparkles, tag: 'Royal Oak Heritage' },
  { name: 'Vacheron Constantin', icon: Shield, tag: 'Geneva Hallmark' },
  { name: 'Cartier', icon: Star, tag: 'Artisanal Shapes' },
  { name: 'Omega', icon: Cpu, tag: 'Co-Axial Master' },
  { name: 'Bvlgari Octo', icon: Star, tag: 'Ultra-Thin Italian' },
  { name: 'Seiko', icon: Compass, tag: 'Japanese Precision' },
  { name: 'Edifice', icon: Clock, tag: 'Solar Sapphire' },
  { name: 'Fossil', icon: RefreshCw, tag: 'Modern Heritage' },
  { name: 'Titan', icon: Sparkles, tag: 'Edge Mechanical' },
  { name: 'Timex', icon: Award, tag: 'Marlin Automatic' },
  { name: 'Breitling', icon: Clock, tag: 'Aviation Instruments' },
  { name: 'Hublot', icon: RefreshCw, tag: 'Fusion Materials' },
];

export default function BrandCarousel() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Duplicate items to ensure smooth infinite wrap-around
  const doubleBrands = [...BRANDS, ...BRANDS];

  return (
    <div className="brand-carousel-container">
      <div 
        className="brand-marquee-track"
        style={{
          animation: 'marquee-scroll 32s linear infinite',
          animationPlayState: hoveredIndex !== null ? 'paused' : 'running'
        }}
      >
        {doubleBrands.map((brand, idx) => {
          const Icon = brand.icon;
          const isHovered = hoveredIndex === idx;

          return (
            <div
              key={idx}
              className="brand-logo-item"
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transform: isHovered ? 'scale(1.15) rotate(4deg)' : 'scale(1) rotate(0deg)',
                color: isHovered ? 'var(--accent-gold-light)' : 'var(--text-muted)',
                filter: isHovered ? 'drop-shadow(var(--gold-glow))' : 'none',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Icon size={24} style={{ opacity: 0.8 }} />
                <span
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.25rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                  }}
                >
                  {brand.name}
                </span>
              </div>

              {/* Reveal text on hover */}
              <div
                style={{
                  height: '14px',
                  opacity: isHovered ? 1 : 0,
                  transform: isHovered ? 'translateY(0)' : 'translateY(5px)',
                  transition: 'all 0.4s ease-out',
                  position: 'absolute',
                  bottom: '-22px',
                  width: 'max-content',
                  textAlign: 'center',
                }}
                className="brand-name-reveal"
              >
                {brand.tag}
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(calc(-50% - 3rem));
          }
        }
      `}</style>
    </div>
  );
}
