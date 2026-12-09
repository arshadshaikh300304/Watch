import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, Trash2, ArrowLeft } from 'lucide-react';
import { WATCHES } from '../data/watches';
import Magnetic from './Magnetic';

export default function WishlistPage({ wishlist, onToggleWishlist, onAddToCart, onQuickView, onGoHome }) {
  const wishlistedItems = WATCHES.filter((w) => wishlist.includes(w.id));

  const handleCartClick = (e, watch) => {
    e.stopPropagation();
    const rect = e.currentTarget.getBoundingClientRect();
    const startPos = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
    onAddToCart(watch, startPos);
  };

  return (
    <div className="wishlist-page-container" style={{ padding: '8rem 8% 6rem 8%', minHeight: '80vh', textAlign: 'center', backgroundColor: 'var(--bg-primary)' }}>
      {/* Page Header */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem', gap: '1rem' }}>
        <Magnetic range={20}>
          <button
            onClick={onGoHome}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: 'var(--accent-gold)',
              marginBottom: '1rem',
            }}
          >
            <ArrowLeft size={14} /> Back to Catalog
          </button>
        </Magnetic>
        <h2 style={{ fontSize: '2.5rem', textTransform: 'uppercase', color: '#fff' }}>
          My Private Registry
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '500px' }}>
          Your curated collection of precision calibers and limited edition timepieces.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {wishlistedItems.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1.5rem',
              padding: '4rem 0',
              border: '1px dashed rgba(255,255,255,0.06)',
              borderRadius: '16px',
              backgroundColor: 'var(--bg-secondary)',
            }}
          >
            <Heart size={44} style={{ color: 'var(--text-muted)', strokeWidth: 1.2 }} />
            <span style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
              No calibers registered in your registry
            </span>
            <Magnetic range={25}>
              <button
                onClick={onGoHome}
                style={{
                  padding: '0.9rem 2.2rem',
                  backgroundColor: 'var(--accent-gold)',
                  color: 'var(--bg-primary)',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  borderRadius: '4px',
                  boxShadow: 'var(--gold-glow)',
                }}
              >
                Browse Calibers
              </button>
            </Magnetic>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
              gap: '2.5rem',
            }}
          >
            {wishlistedItems.map((watch) => (
              <motion.div
                key={watch.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 150, damping: 18 }}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
                onClick={() => onQuickView(watch)}
                whileHover={{ y: -8, borderColor: 'rgba(194, 160, 93, 0.25)' }}
              >
                {/* Header (Rating & Remove) */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                    <Star size={13} fill="var(--accent-gold)" stroke="none" />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{watch.rating}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(watch.id);
                    }}
                    style={{
                      color: 'var(--text-muted)',
                      padding: '0.4rem',
                      borderRadius: '4px',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-green-light)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Watch Image */}
                <div
                  style={{
                    height: '180px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#070707',
                    borderRadius: '12px',
                    position: 'relative',
                  }}
                >
                  <img
                    src={watch.image}
                    alt={watch.name}
                    style={{
                      height: '85%',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))',
                    }}
                  />
                </div>

                {/* Product Metadata */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                  <span style={{ fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent-gold)' }}>
                    {watch.brand}
                  </span>
                  <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 500 }}>
                    {watch.name}
                  </h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.4rem' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                      {watch.ref}
                    </span>
                    <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                      ₹{watch.price.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <button
                  onClick={(e) => handleCartClick(e, watch)}
                  style={{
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
                  Allocate to Cart
                </button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
