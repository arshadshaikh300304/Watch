import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Box, Star } from 'lucide-react';
import { WATCHES } from '../data/watches';

const BRANDS = [
  'All',
  'Timex',
  'Titan',
  'Fossil',
  'Edifice',
  'Seiko',
  'Omega',
  'Bvlgari Octo',
  'Rolex',
  'Patek Philippe',
  'Audemars Piguet',
  'Vacheron Constantin',
];

function ProductCard({ watch, onAddToCart, onQuickView, isWishlisted, onToggleWishlist }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reflection, setReflection] = useState({ x: 0, y: 0 });
  const [wishlistSparkling, setWishlistSparkling] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5; // [-0.5, 0.5]
    const y = (e.clientY - top) / height - 0.5; // [-0.5, 0.5]
    
    // Tilt angle up to 12 degrees
    setTilt({ x: x * 12, y: y * -12 });
    
    // Reflection glare offset percentage
    setReflection({ x: (x + 0.5) * 100, y: (y + 0.5) * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setReflection({ x: 0, y: 0 });
  };

  const handleWishlistClick = (e) => {
    e.stopPropagation();
    onToggleWishlist(watch.id);
    if (!isWishlisted) {
      setWishlistSparkling(true);
      setTimeout(() => setWishlistSparkling(false), 800);
    }
  };

  const handleCartClick = (e) => {
    e.stopPropagation();
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const startPos = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    onAddToCart(watch, startPos);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="product-card-container interactive-hover"
      style={{
        transformStyle: 'preserve-3d',
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) translateY(0px)`,
        boxShadow: tilt.x || tilt.y ? '0 25px 50px rgba(0,0,0,0.5), 0 0 25px rgba(197, 168, 128, 0.1)' : '0 10px 30px rgba(0,0,0,0.3)',
        borderColor: tilt.x || tilt.y ? 'rgba(197, 168, 128, 0.25)' : 'var(--border-color)',
        transition: 'box-shadow 0.2s, border-color 0.2s, transform 0.1s ease-out',
      }}
      onClick={() => onQuickView(watch)}
    >
      {/* Absolute image reflection glare */}
      {tilt.x !== 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at ${reflection.x}% ${reflection.y}%, rgba(255,255,255,0.06) 0%, transparent 60%)`,
            pointerEvents: 'none',
            zIndex: 3,
          }}
        />
      )}

      {/* Card Header (Category & Ref) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-muted)' }}>
          {watch.category} | {watch.ref}
        </span>
        <button
          onClick={handleWishlistClick}
          style={{
            position: 'relative',
            color: isWishlisted ? 'var(--accent-red)' : 'var(--text-muted)',
            zIndex: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <motion.div
            animate={isWishlisted ? { scale: [1, 1.4, 0.9, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <Heart size={18} fill={isWishlisted ? 'var(--accent-red)' : 'none'} />
          </motion.div>

          {/* Sparkles particle glow */}
          {wishlistSparkling && (
            <motion.div
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
              }}
            >
              {[...Array(6)].map((_, i) => {
                const angle = (i * 360) / 6;
                const radians = (angle * Math.PI) / 180;
                return (
                  <motion.div
                    key={i}
                    initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                    animate={{
                      x: Math.cos(radians) * 20,
                      y: Math.sin(radians) * 20,
                      scale: 0,
                      opacity: 0,
                    }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    style={{
                      position: 'absolute',
                      width: '4px',
                      height: '4px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--accent-gold)',
                    }}
                  />
                );
              })}
            </motion.div>
          )}
        </button>
      </div>

      {/* Watch Image with Hover Zoom */}
      <div
        style={{
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#070707',
          borderRadius: '12px',
        }}
      >
        <motion.img
          src={watch.image}
          alt={watch.name}
          whileHover={{ scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
          style={{
            height: '85%',
            objectFit: 'contain',
            filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))',
            transform: 'translateZ(20px)',
          }}
        />

        {/* Subtle 3D badge on watch pic */}
        <div
          style={{
            position: 'absolute',
            bottom: '0.6rem',
            right: '0.6rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            padding: '0.24rem 0.55rem',
            borderRadius: '999px',
            backgroundColor: 'rgba(10, 10, 10, 0.78)',
            border: '1px solid rgba(194, 160, 93, 0.3)',
            color: 'var(--accent-gold-light)',
            fontSize: '0.62rem',
            fontWeight: 600,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            zIndex: 2,
          }}
        >
          <Box size={11} style={{ color: 'var(--accent-gold)' }} />
          3D
        </div>

        {/* Hover quick view overlay indicator */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(5,5,5,0.48)',
            backdropFilter: 'blur(3px)',
            opacity: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            color: '#fff',
            fontSize: '0.8rem',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            fontWeight: 500,
            transition: 'opacity 0.3s',
            zIndex: 3,
          }}
          className="hover-overlay-view"
        >
          <Box size={16} style={{ color: 'var(--accent-gold)' }} />
          3D Watch Showcase
        </div>
      </div>

      {/* Footer Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem', textAlign: 'left' }}>
        <span style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}>
          {watch.brand}
        </span>
        <h4 style={{ color: '#fff', fontSize: '1.1rem', fontWeight: 500, textTransform: 'uppercase' }}>
          {watch.name}
        </h4>
        
        {/* Rating and Price row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
            <Star size={13} fill="var(--accent-gold)" stroke="none" />
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{watch.rating}</span>
          </div>
          <span style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)' }}>
            ₹{watch.price.toLocaleString('en-IN')}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: 'flex', gap: '0.8rem', zIndex: 4, marginTop: '0.4rem' }}>
        <button
          onClick={handleCartClick}
          style={{
            flex: 1,
            padding: '0.8rem',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
            e.currentTarget.style.color = 'var(--bg-primary)';
            e.currentTarget.style.boxShadow = 'var(--gold-glow)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
            e.currentTarget.style.color = '#fff';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <ShoppingBag size={14} />
          Add to Cart
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(watch);
          }}
          title="Open 3D Watch Showcase"
          style={{
            padding: '0.8rem 0.9rem',
            backgroundColor: 'rgba(194, 160, 93, 0.1)',
            border: '1px solid rgba(194, 160, 93, 0.28)',
            borderRadius: '4px',
            color: 'var(--accent-gold-light)',
            fontSize: '0.72rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            transition: 'all 0.3s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--accent-gold)';
            e.currentTarget.style.color = 'var(--bg-primary)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'rgba(194, 160, 93, 0.1)';
            e.currentTarget.style.color = 'var(--accent-gold-light)';
          }}
        >
          <Box size={14} />
          3D
        </button>
      </div>

      <style>{`
        .product-card-container:hover .hover-overlay-view {
          opacity: 1 !important;
        }
      `}</style>
    </motion.div>
  );
}

export default function ProductFilters({ onAddToCart, onQuickView, wishlist, onToggleWishlist }) {
  const [activeBrand, setActiveBrand] = useState('All');

  // Filter watches based on selection and keep sorted from low to high price
  const filteredWatches = (activeBrand === 'All'
    ? WATCHES
    : WATCHES.filter((w) => w.brand === activeBrand)
  )
    .slice()
    .sort((a, b) => a.price - b.price);

  return (
    <section
      id="collections-boutique"
      style={{
        padding: '8rem 8%',
        backgroundColor: 'var(--bg-primary)',
        position: 'relative',
        zIndex: 5,
      }}
    >
      {/* Title */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2 style={{ fontSize: '1.1rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--accent-gold)', marginBottom: '1rem' }}>
          Interactive Registry
        </h2>
        <h3 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', color: '#fff', textTransform: 'uppercase' }}>
          Explore The Boutique
        </h3>
      </div>

      {/* Filter Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '4rem',
        }}
      >
        {BRANDS.map((brand) => {
          const isActive = activeBrand === brand;
          return (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              style={{
                padding: '0.8rem 1.6rem',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontWeight: 600,
                color: isActive ? '#fff' : 'var(--text-secondary)',
                position: 'relative',
                transition: 'color 0.3s',
              }}
            >
              {brand}
              {isActive && (
                <motion.div
                  layoutId="activeTabUnderline"
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: '10%',
                    right: '10%',
                    height: '2px',
                    backgroundColor: 'var(--accent-gold)',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Product Grid inside AnimatePresence */}
      <motion.div
        layout
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '2.5rem',
        }}
      >
        <AnimatePresence mode="popLayout">
          {filteredWatches.map((watch) => (
            <motion.div
              layout
              key={watch.id}
              initial={{ opacity: 0, y: 40, filter: 'blur(6px)', scale: 0.95 }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)', scale: 1 }}
              exit={{ 
                opacity: 0, 
                y: 40, 
                filter: 'blur(6px)', 
                scale: 0.95,
                transition: { duration: 0.4, ease: 'easeInOut' }
              }}
              transition={{
                type: 'spring',
                stiffness: 140,
                damping: 18,
                mass: 0.5,
              }}
            >
              <ProductCard
                watch={watch}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                isWishlisted={wishlist.includes(watch.id)}
                onToggleWishlist={onToggleWishlist}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
