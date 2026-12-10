import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShoppingBag,
  Heart,
  Star,
  Compass,
  ShieldCheck,
  Box,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Ruler,
} from 'lucide-react';
import Magnetic from './Magnetic';
import Watch3DViewer from './Watch3DViewer';

export default function QuickViewModal({
  watch,
  isOpen,
  onClose,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  allWatches = [],
  onSelectWatch,
}) {
  const [viewMode, setViewMode] = useState('3d'); // '3d' | 'photo'

  if (!watch) return null;

  const handleClose = () => {
    setViewMode('3d');
    onClose();
  };

  const spec = watch.spec3d || {};
  const currentIndex = allWatches.findIndex((w) => w.id === watch.id);

  const handleCycleWatch = (delta) => {
    if (!allWatches.length || !onSelectWatch) return;
    const nextIdx = (currentIndex + delta + allWatches.length) % allWatches.length;
    onSelectWatch(allWatches[nextIdx]);
  };

  const handleCartClick = () => {
    const startPos = {
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    };
    onAddToCart(watch, startPos);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
          }}
        >
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.88)',
              backdropFilter: 'blur(16px)',
            }}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 15 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '1020px',
              maxHeight: '92vh',
              overflowY: 'auto',
              backgroundColor: '#090a09',
              border: '1px solid rgba(194, 160, 93, 0.16)',
              borderRadius: '24px',
              padding: '2.2rem 2.5rem',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.92), var(--gold-glow)',
              zIndex: 1001,
            }}
          >
            {/* Ambient Background Gold/Green Glow */}
            <div
              style={{
                position: 'absolute',
                top: '-60px',
                right: '-60px',
                width: '360px',
                height: '360px',
                background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.18) 0%, transparent 70%)',
                filter: 'blur(35px)',
                pointerEvents: 'none',
              }}
            />

            {/* Top Header Row: Showcase Badge + View Mode Switch + Close */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.4rem',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <span
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-gold)',
                    fontWeight: 700,
                  }}
                >
                  3D Watch Showcase
                </span>
                <span style={{ color: 'rgba(255,255,255,0.18)' }}>|</span>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {watch.ref}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                {/* 3D / Studio Photo Toggle */}
                <div
                  style={{
                    display: 'inline-flex',
                    padding: '0.25rem',
                    borderRadius: '999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('3d')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      backgroundColor: viewMode === '3d' ? 'var(--accent-gold)' : 'transparent',
                      color: viewMode === '3d' ? '#050505' : 'var(--text-secondary)',
                      transition: 'all 0.25s',
                    }}
                  >
                    <Box size={13} />
                    3D View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('photo')}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '999px',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      backgroundColor: viewMode === 'photo' ? 'var(--accent-gold)' : 'transparent',
                      color: viewMode === 'photo' ? '#050505' : 'var(--text-secondary)',
                      transition: 'all 0.25s',
                    }}
                  >
                    <ImageIcon size={13} />
                    Studio Pic
                  </button>
                </div>

                {/* Close Button */}
                <button
                  onClick={handleClose}
                  aria-label="Close 3D Watch Showcase"
                  style={{
                    color: 'var(--text-secondary)',
                    padding: '0.5rem',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#fff';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)';
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Grid Content */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1.15fr 1fr',
                gap: '2.6rem',
                alignItems: 'center',
              }}
              className="modal-grid-responsive"
            >
              {/* Left Column: Interactive 3D Watch Stage OR Studio Photo */}
              <div
                className="modal-stage-box"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'radial-gradient(circle at center, #141714 0%, #050505 80%)',
                  border: '1px solid rgba(194, 160, 93, 0.14)',
                  borderRadius: '18px',
                  height: '410px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                {viewMode === '3d' ? (
                  <Watch3DViewer watch={watch} />
                ) : (
                  <motion.img
                    key={watch.id}
                    src={watch.image}
                    alt={watch.name}
                    initial={{ rotateY: 160, scale: 0.84, opacity: 0 }}
                    animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 90, damping: 16 }}
                    style={{
                      height: '82%',
                      maxWidth: '90%',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.65))',
                    }}
                  />
                )}
              </div>

              {/* Right Column: Product details */}
              <motion.div
                key={watch.id}
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.9rem',
                  textAlign: 'left',
                }}
              >
                {/* Brand */}
                <motion.span
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  style={{ fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}
                >
                  {watch.brand} • {watch.category}
                </motion.span>

                {/* Name */}
                <motion.h3
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  style={{ fontSize: '2rem', textTransform: 'uppercase', color: '#fff', lineHeight: 1.12 }}
                >
                  {watch.name}
                </motion.h3>

                {/* Price and rating row */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', margin: '0.15rem 0', flexWrap: 'wrap' }}
                >
                  <span style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                    ₹{watch.price.toLocaleString('en-IN')}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(watch.rating) ? 'var(--accent-gold)' : 'none'} stroke="var(--accent-gold)" />
                    ))}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginLeft: '0.3rem' }}>
                      ({watch.rating} / 5.0)
                    </span>
                  </div>
                </motion.div>

                {/* Watch-Specific Caliber Specs */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '0.75rem',
                    padding: '1rem 0',
                    borderTop: '1px solid rgba(255,255,255,0.06)',
                    borderBottom: '1px solid rgba(255,255,255,0.06)',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Compass size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>{spec.caliber || 'Geneva Automatic Caliber'}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <ShieldCheck size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>{spec.powerReserve || '72 Hours'} Reserve</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Ruler size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>Case: {spec.caseDiameter || '41 mm'}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Droplets size={14} style={{ color: 'var(--accent-gold)', flexShrink: 0 }} />
                    <span>WR: {spec.waterResistance || '100m'}</span>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
                  style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}
                >
                  <Magnetic range={30}>
                    <button
                      onClick={handleCartClick}
                      style={{
                        padding: '0.95rem 1.8rem',
                        backgroundColor: 'var(--accent-gold)',
                        color: 'var(--bg-primary)',
                        fontWeight: 700,
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.14em',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        boxShadow: 'var(--gold-glow)',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-gold-light)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--accent-gold)')}
                    >
                      <ShoppingBag size={14} />
                      Secure Vault Allocation
                    </button>
                  </Magnetic>

                  <Magnetic range={30}>
                    <button
                      onClick={() => onToggleWishlist(watch.id)}
                      aria-label="Toggle Wishlist"
                      style={{
                        padding: '0.95rem',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        borderRadius: '4px',
                        color: isWishlisted ? 'var(--accent-red)' : 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)')}
                      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)')}
                    >
                      <Heart size={16} fill={isWishlisted ? 'var(--accent-red)' : 'none'} />
                    </button>
                  </Magnetic>
                </motion.div>
              </motion.div>
            </div>

            {/* Bottom Watch Switcher Bar */}
            {allWatches.length > 1 && onSelectWatch && (
              <div
                style={{
                  marginTop: '1.6rem',
                  paddingTop: '1.2rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.8rem',
                }}
              >
                <button
                  type="button"
                  onClick={() => handleCycleWatch(-1)}
                  aria-label="Previous Watch"
                  style={{
                    padding: '0.45rem',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexShrink: 0,
                  }}
                >
                  <ChevronLeft size={16} />
                </button>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    overflowX: 'auto',
                    paddingBottom: '0.2rem',
                    flex: 1,
                  }}
                >
                  {allWatches.map((item) => {
                    const isSelected = item.id === watch.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectWatch(item)}
                        title={`${item.brand} ${item.name}`}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.35rem 0.65rem',
                          borderRadius: '10px',
                          backgroundColor: isSelected ? 'rgba(194, 160, 93, 0.14)' : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${isSelected ? 'var(--accent-gold)' : 'rgba(255,255,255,0.06)'}`,
                          flexShrink: 0,
                          transition: 'all 0.2s',
                        }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          style={{ width: '26px', height: '26px', objectFit: 'contain', borderRadius: '4px' }}
                        />
                        <span
                          style={{
                            fontSize: '0.68rem',
                            color: isSelected ? '#fff' : 'var(--text-secondary)',
                            whiteSpace: 'nowrap',
                            fontWeight: isSelected ? 600 : 400,
                          }}
                        >
                          {item.brand}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handleCycleWatch(1)}
                  aria-label="Next Watch"
                  style={{
                    padding: '0.45rem',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'var(--text-secondary)',
                    display: 'flex',
                    flexShrink: 0,
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Style overrides for responsive modal */}
      <style>{`
        @media (max-width: 768px) {
          .modal-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .modal-stage-box {
            height: 300px !important;
          }
        }
      `}</style>
    </AnimatePresence>
  );
}
