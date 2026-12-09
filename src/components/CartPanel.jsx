import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShieldCheck, ShoppingBag } from 'lucide-react';
import Magnetic from './Magnetic';

export default function CartPanel({ isOpen, onClose, cartItems, onRemove, onCheckout }) {
  const totalPrice = cartItems.reduce((acc, item) => acc + item.watch.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1100,
            display: 'flex',
            justifyContent: 'flex-end',
          }}
        >
          {/* Backdrop Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.75)',
              backdropFilter: 'blur(10px)',
            }}
          />

          {/* Cart Panel Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '450px',
              height: '100%',
              backgroundColor: '#0a0a0a',
              borderLeft: '1px solid rgba(255, 255, 255, 0.06)',
              boxShadow: '-10px 0 40px rgba(0,0,0,0.8)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 1101,
            }}
          >
            {/* Header */}
            <div
              style={{
                padding: '2rem 1.5rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <ShoppingBag size={20} style={{ color: 'var(--accent-gold)' }} />
                <h3 style={{ color: '#fff', fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Secure Ledger
                </h3>
              </div>
              <button
                onClick={onClose}
                style={{
                  color: 'var(--text-secondary)',
                  padding: '0.4rem',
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
                <X size={16} />
              </button>
            </div>

            {/* Cart Items List */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem 1.5rem' }}>
              {cartItems.length === 0 ? (
                <div
                  style={{
                    height: '80%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '1rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <ShoppingBag size={48} style={{ opacity: 0.15, strokeWidth: 1 }} />
                  <span style={{ fontSize: '0.85rem', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                    Vault is empty
                  </span>
                </div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: 0.1 } },
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}
                >
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.watch.id}
                      variants={{
                        hidden: { opacity: 0, x: 20 },
                        visible: { opacity: 1, x: 0 },
                      }}
                      transition={{ duration: 0.5 }}
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'center',
                        backgroundColor: '#050505',
                        border: '1px solid rgba(255, 255, 255, 0.03)',
                        borderRadius: '8px',
                        padding: '1rem',
                      }}
                    >
                      <img
                        src={item.watch.image}
                        alt={item.watch.name}
                        style={{
                          width: '60px',
                          height: '60px',
                          objectFit: 'contain',
                          backgroundColor: '#0a0a0a',
                          borderRadius: '4px',
                          padding: '0.2rem',
                          border: '1px solid rgba(255,255,255,0.02)',
                        }}
                      />
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', textAlign: 'left', gap: '0.2rem' }}>
                        <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--accent-gold)', letterSpacing: '0.1em' }}>
                          {item.watch.brand}
                        </span>
                        <h4 style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 500 }}>
                          {item.watch.name}
                        </h4>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                          {item.quantity} x ₹{item.watch.price.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <button
                        onClick={() => onRemove(item.watch.id)}
                        style={{
                          color: 'var(--text-muted)',
                          padding: '0.5rem',
                          borderRadius: '4px',
                          transition: 'color 0.3s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-red)')}
                        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                      >
                        <Trash2 size={15} />
                      </button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer Summary */}
            {cartItems.length > 0 && (
              <div
                style={{
                  padding: '2rem 1.5rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                  backgroundColor: '#070707',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)' }}>
                    Total Allocation
                  </span>
                  <span style={{ fontSize: '1.3rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)' }}>
                    ₹{totalPrice.toLocaleString('en-IN')}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', justifyContent: 'center' }}>
                  <ShieldCheck size={14} style={{ color: 'var(--accent-gold)' }} />
                  <span>Insured courier vault shipment included.</span>
                </div>

                <Magnetic range={25}>
                  <button
                    onClick={onCheckout}
                    style={{
                      width: '100%',
                      padding: '1.1rem',
                      backgroundColor: 'var(--accent-gold)',
                      color: 'var(--bg-primary)',
                      fontWeight: 700,
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      fontSize: '0.8rem',
                      boxShadow: 'var(--gold-glow-strong)',
                      transition: 'all 0.3s',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold-light)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-gold)'}
                  >
                    Proceed to Vault Checkout
                  </button>
                </Magnetic>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
