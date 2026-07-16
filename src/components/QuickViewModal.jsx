import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Heart, Star, Compass, ShieldCheck } from 'lucide-react';
import Magnetic from './Magnetic';

export default function QuickViewModal({ watch, isOpen, onClose, onAddToCart, isWishlisted, onToggleWishlist }) {
  if (!watch) return null;

  const handleCartClick = () => {
    // Start cart flying from center of modal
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
            padding: '2rem',
          }}
        >
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(15px)',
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
              maxWidth: '900px',
              backgroundColor: '#0a0a0a',
              border: '1px solid rgba(255, 255, 255, 0.06)',
              borderRadius: '24px',
              padding: '3rem',
              boxShadow: '0 30px 70px rgba(0, 0, 0, 0.9), var(--gold-glow)',
              zIndex: 1001,
              overflow: 'hidden',
            }}
          >
            {/* Ambient Background Gold Dust Glow */}
            <div
              style={{
                position: 'absolute',
                top: '-50px',
                right: '-50px',
                width: '350px',
                height: '350px',
                background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.15) 0%, transparent 70%)',
                filter: 'blur(30px)',
                pointerEvents: 'none',
              }}
            />

            {/* Close Button */}
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '1.5rem',
                right: '1.5rem',
                color: 'var(--text-secondary)',
                padding: '0.5rem',
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#fff';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--text-secondary)';
                e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)';
              }}
            >
              <X size={18} />
            </button>

            {/* Grid Content */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1.1fr',
                gap: '3.5rem',
                alignItems: 'center',
              }}
              className="modal-grid-responsive"
            >
              {/* Left Column (Spinnable Watch Image) */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#050505',
                  border: '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '16px',
                  height: '340px',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <motion.img
                  src={watch.image}
                  alt={watch.name}
                  initial={{ rotateY: 180, scale: 0.8, opacity: 0 }}
                  animate={{ rotateY: 0, scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 80, damping: 15, delay: 0.1 }}
                  style={{
                    height: '80%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))',
                  }}
                />
              </div>

              {/* Right Column (Product details slide upward) */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
                }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  textAlign: 'left',
                }}
              >
                {/* Brand */}
                <motion.span
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{ fontSize: '0.75rem', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}
                >
                  {watch.brand}
                </motion.span>

                {/* Name */}
                <motion.h3
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{ fontSize: '2.2rem', textTransform: 'uppercase', color: '#fff', lineHeight: 1.1 }}
                >
                  {watch.name}
                </motion.h3>

                {/* Price and rating row */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{ display: 'flex', alignItems: 'center', gap: '2rem', margin: '0.2rem 0' }}
                >
                  <span style={{ fontSize: '1.4rem', color: '#fff', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
                    ₹{(watch.price * 85).toLocaleString()}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill={i < Math.floor(watch.rating) ? 'var(--accent-gold)' : 'none'} stroke="var(--accent-gold)" />
                    ))}
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginLeft: '0.3rem' }}>
                      ({watch.rating} / 5.0)
                    </span>
                  </div>
                </motion.div>

                {/* Tech Specs */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.6rem',
                    padding: '1rem 0',
                    borderTop: '1px solid rgba(255,255,255,0.05)',
                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <Compass size={14} style={{ color: 'var(--accent-gold)' }} />
                    <span>Geneva caliber finishing with automatic bi-directional winding.</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                    <ShieldCheck size={14} style={{ color: 'var(--accent-gold)' }} />
                    <span>72-hour power reserve with parachrom hairspring stability.</span>
                  </div>
                </motion.div>

                {/* Actions */}
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                  style={{ display: 'flex', gap: '1.5rem', marginTop: '0.8rem' }}
                >
                  <Magnetic range={30}>
                    <button
                      onClick={handleCartClick}
                      style={{
                        padding: '1rem 2rem',
                        backgroundColor: 'var(--accent-gold)',
                        color: 'var(--bg-primary)',
                        fontWeight: 700,
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontSize: '0.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.6rem',
                        boxShadow: 'var(--gold-glow)',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold-light)'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold)'}
                    >
                      <ShoppingBag size={14} />
                      Secure Vault Allocation
                    </button>
                  </Magnetic>

                  <Magnetic range={30}>
                    <button
                      onClick={() => onToggleWishlist(watch.id)}
                      style={{
                        padding: '1rem',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '4px',
                        color: isWishlisted ? 'var(--accent-red)' : 'var(--text-primary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.3s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
                      onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)'}
                    >
                      <Heart size={16} fill={isWishlisted ? 'var(--accent-red)' : 'none'} />
                    </button>
                  </Magnetic>
                </motion.div>
              </motion.div>
            </div>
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
          .modal-grid-responsive div {
            height: 240px !important;
          }
        }
      `}</style>
    </AnimatePresence>
  );
}
