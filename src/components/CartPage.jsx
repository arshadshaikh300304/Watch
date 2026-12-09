import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, ShoppingBag, CreditCard, ShieldCheck, CheckCircle2, ArrowLeft, Loader2, Smartphone, Send } from 'lucide-react';
import Magnetic from './Magnetic';

export default function CartPage({ cartItems, onRemove, setCartItems, onGoHome }) {
  const [paymentMethod, setPaymentMethod] = useState('card'); // card | gpay | phonepe | upi | razorpay
  const [formData, setFormData] = useState({ name: '', email: '', address: '', card: '', upiId: '', phone: '' });
  const [checkoutStep, setCheckoutStep] = useState('idle'); // idle -> verifying -> success
  const [processMsg, setProcessMsg] = useState('');
  const [txnId, setTxnId] = useState(0);

  // Prices are stored in INR
  const subtotal = cartItems.reduce((acc, item) => acc + item.watch.price * item.quantity, 0);
  const insurance = subtotal > 0 ? 12000 : 0; // ₹12,000 vault insurance
  const total = subtotal + insurance;

  const handleQtyChange = (watchId, change) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.watch.id === watchId ? { ...item, quantity: Math.max(1, item.quantity + change) } : item
        )
    );
  };

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setCheckoutStep('verifying');
    
    const messages = {
      card: [
        'Vetting security ledger...',
        'Confirming bank clearance...',
        'Acquiring dispatch insurance...',
        'Registering ownership ledger...'
      ],
      upi: [
        'Sending UPI collect request...',
        'Waiting for mobile app authorization...',
        'Verifying VPA confirmation...',
        'Registering ownership ledger...'
      ],
      gpay: [
        'Initiating GPay collection flow...',
        'Verifying Google Pay transaction...',
        'Acquiring dispatch insurance...',
        'Registering ownership ledger...'
      ],
      phonepe: [
        'Connecting PhonePe API gateway...',
        'Awaiting payment clearance notification...',
        'Verifying transaction hash...',
        'Registering ownership ledger...'
      ],
      razorpay: [
        'Redirecting to Razorpay secure gateway...',
        'Checking secure webhook logs...',
        'Verifying multi-sig transaction...',
        'Registering ownership ledger...'
      ]
    };

    const flow = messages[paymentMethod] || messages.card;

    setProcessMsg(flow[0]);
    setTimeout(() => {
      setProcessMsg(flow[1]);
      setTimeout(() => {
        setProcessMsg(flow[2]);
        setTimeout(() => {
          setProcessMsg(flow[3]);
          setTimeout(() => {
            setTxnId(Math.floor(Math.random() * 899999 + 100000));
            setCheckoutStep('success');
            setCartItems([]); // Clear cart
          }, 1000);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  return (
    <div className="cart-page-container" style={{ padding: '8rem 8% 6rem 8%', minHeight: '80vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Back button */}
      <div style={{ textAlign: 'left', marginBottom: '2rem' }}>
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
            }}
          >
            <ArrowLeft size={14} /> Continue Exploring
          </button>
        </Magnetic>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '4rem' }} className="cart-grid-responsive">
        {/* Left Column: Cart items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: '2.2rem', textTransform: 'uppercase', color: '#fff' }}>
            Shopping Cart
          </h2>

          {cartItems.length === 0 ? (
            <div
              style={{
                border: '1px dashed rgba(255,255,255,0.06)',
                borderRadius: '16px',
                padding: '4rem 2rem',
                textAlign: 'center',
                backgroundColor: 'var(--bg-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
              }}
            >
              <ShoppingBag size={40} style={{ color: 'var(--text-muted)' }} />
              <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                Your shopping cart is empty
              </span>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {cartItems.map((item) => (
                <motion.div
                  key={item.watch.id}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{
                    display: 'flex',
                    gap: '1.5rem',
                    alignItems: 'center',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '12px',
                    padding: '1.5rem',
                  }}
                  className="cart-item-responsive"
                >
                  <img
                    src={item.watch.image}
                    alt={item.watch.name}
                    style={{
                      width: '80px',
                      height: '80px',
                      objectFit: 'contain',
                      backgroundColor: '#050505',
                      borderRadius: '8px',
                      padding: '0.3rem',
                      border: '1px solid rgba(255,255,255,0.03)',
                    }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'var(--accent-gold)', letterSpacing: '0.15em' }}>
                      {item.watch.brand}
                    </span>
                    <h4 style={{ color: '#fff', fontSize: '1.05rem', fontWeight: 500 }}>
                      {item.watch.name}
                    </h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {item.watch.ref}
                    </span>
                  </div>

                  {/* Quantity adjustment */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', padding: '0.3rem 0.5rem' }}>
                    <button
                      onClick={() => handleQtyChange(item.watch.id, -1)}
                      style={{ color: '#fff', fontSize: '1rem', fontWeight: 'bold', width: '20px' }}
                    >
                      -
                    </button>
                    <span style={{ color: '#fff', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => handleQtyChange(item.watch.id, 1)}
                      style={{ color: '#fff', fontSize: '1rem', fontWeight: 'bold', width: '20px' }}
                    >
                      +
                    </button>
                  </div>

                  <span style={{ fontSize: '1.1rem', fontWeight: 600, color: '#fff', fontFamily: 'var(--font-mono)', minWidth: '100px', textAlign: 'right' }}>
                    ₹{(item.watch.price * item.quantity).toLocaleString('en-IN')}
                  </span>

                  <button
                    onClick={() => onRemove(item.watch.id)}
                    style={{
                      color: 'var(--text-muted)',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-green-light)')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Checkout Summary & Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}>
          <h2 style={{ fontSize: '2.2rem', textTransform: 'uppercase', color: '#fff' }}>
            Summary
          </h2>

          <div
            style={{
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '16px',
              padding: '2.2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem',
            }}
          >
            {/* Price list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span style={{ color: '#fff', fontFamily: 'var(--font-mono)' }}>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Vault Allocation & Insurance</span>
                <span style={{ color: '#fff', fontFamily: 'var(--font-mono)' }}>₹{insurance.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Insured Secure Shipping</span>
                <span style={{ color: 'var(--accent-gold-light)' }}>Free</span>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', margin: '0.8rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', color: '#fff', fontWeight: 600 }}>
                <span>Total</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-gold-light)' }}>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* Checkout Form */}
            {cartItems.length > 0 && (
              <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
                <h3 style={{ fontSize: '0.85rem', color: 'var(--accent-gold)', textTransform: 'uppercase', letterSpacing: '0.15em', marginBottom: '0.4rem' }}>
                  Vault Allocation Form
                </h3>
                <input
                  type="text"
                  placeholder="Collector Name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    padding: '0.9rem 1.2rem',
                    backgroundColor: 'rgba(5, 5, 5, 0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.85rem',
                  }}
                />
                <input
                  type="email"
                  placeholder="Secure Email Address"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    padding: '0.9rem 1.2rem',
                    backgroundColor: 'rgba(5, 5, 5, 0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.85rem',
                  }}
                />
                <input
                  type="text"
                  placeholder="Vault Dispatch Address"
                  required
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  style={{
                    padding: '0.9rem 1.2rem',
                    backgroundColor: 'rgba(5, 5, 5, 0.6)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderRadius: '4px',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.85rem',
                  }}
                />

                {/* Indian Payment Option Grid Selector */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Select Payment Gateway
                  </span>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }} className="payment-gateway-responsive">
                    {[
                      { id: 'card', label: 'Card' },
                      { id: 'gpay', label: 'Google Pay' },
                      { id: 'phonepe', label: 'PhonePe' },
                      { id: 'upi', label: 'UPI ID' },
                      { id: 'razorpay', label: 'Razorpay' }
                    ].map((method) => {
                      const isSelected = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          style={{
                            padding: '0.7rem 0.5rem',
                            backgroundColor: isSelected ? 'rgba(0, 79, 48, 0.15)' : 'rgba(5, 5, 5, 0.4)',
                            border: isSelected ? '1px solid var(--accent-gold)' : '1px solid rgba(255, 255, 255, 0.05)',
                            borderRadius: '4px',
                            fontSize: '0.72rem',
                            color: isSelected ? 'var(--accent-gold-light)' : 'var(--text-secondary)',
                            fontWeight: isSelected ? 600 : 400,
                            transition: 'all 0.3s',
                            boxShadow: isSelected ? 'var(--gold-glow)' : 'none',
                            textAlign: 'center',
                          }}
                        >
                          {method.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Conditional Fields based on method */}
                <div style={{ marginTop: '0.4rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {paymentMethod === 'card' && (
                    <input
                      type="text"
                      placeholder="Access Card Number (16-digits)"
                      required
                      value={formData.card}
                      onChange={(e) => setFormData({ ...formData, card: e.target.value })}
                      style={{
                        padding: '0.9rem 1.2rem',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        color: '#fff',
                        outline: 'none',
                        fontSize: '0.85rem',
                        width: '100%',
                      }}
                    />
                  )}

                  {paymentMethod === 'upi' && (
                    <input
                      type="text"
                      placeholder="VPA / UPI ID (e.g. collector@upi)"
                      required
                      value={formData.upiId}
                      onChange={(e) => setFormData({ ...formData, upiId: e.target.value })}
                      style={{
                        padding: '0.9rem 1.2rem',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        color: '#fff',
                        outline: 'none',
                        fontSize: '0.85rem',
                        width: '100%',
                      }}
                    />
                  )}

                  {(paymentMethod === 'gpay' || paymentMethod === 'phonepe') && (
                    <input
                      type="tel"
                      placeholder={paymentMethod === 'gpay' ? 'GPay Linked Mobile Number (10-digits)' : 'PhonePe Linked Mobile Number (10-digits)'}
                      required
                      pattern="[0-9]{10}"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{
                        padding: '0.9rem 1.2rem',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        color: '#fff',
                        outline: 'none',
                        fontSize: '0.85rem',
                        width: '100%',
                      }}
                    />
                  )}

                  {paymentMethod === 'razorpay' && (
                    <div
                      style={{
                        padding: '0.9rem 1.2rem',
                        backgroundColor: 'rgba(0, 79, 48, 0.05)',
                        border: '1px dashed rgba(194, 160, 93, 0.3)',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.5,
                        textAlign: 'left'
                      }}
                    >
                      You will be securely redirected to the **Razorpay Secure Checkout Gateway** to pay via Credit/Debit Cards, UPI, Netbanking, or Wallet.
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)', margin: '0.4rem 0' }}>
                  <ShieldCheck size={14} style={{ color: 'var(--accent-green-light)' }} />
                  <span>256-bit bank encryption secure ledger check.</span>
                </div>

                <Magnetic range={25}>
                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      padding: '1.1rem',
                      backgroundColor: 'var(--accent-gold)',
                      color: 'var(--bg-primary)',
                      fontWeight: 700,
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.6rem',
                      boxShadow: 'var(--gold-glow-strong)',
                    }}
                  >
                    {paymentMethod === 'card' && (
                      <>
                        <CreditCard size={15} />
                        Approve Vault Purchase
                      </>
                    )}
                    {paymentMethod === 'upi' && (
                      <>
                        <Send size={15} />
                        Authorize UPI Request
                      </>
                    )}
                    {paymentMethod === 'gpay' && (
                      <>
                        <Smartphone size={15} />
                        Authorize Google Pay
                      </>
                    )}
                    {paymentMethod === 'phonepe' && (
                      <>
                        <Smartphone size={15} />
                        Authorize PhonePe
                      </>
                    )}
                    {paymentMethod === 'razorpay' && (
                      <>
                        <ShieldCheck size={15} />
                        Redirect to Razorpay
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Full-Screen Verification & Success Overlay */}
      <AnimatePresence>
        {checkoutStep !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 99999,
              backgroundColor: 'rgba(9, 10, 9, 0.95)',
              backdropFilter: 'blur(15px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {checkoutStep === 'verifying' ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', color: '#fff' }}
              >
                <Loader2 size={44} className="animate-spin" style={{ color: 'var(--accent-gold-light)', animation: 'spin 1.2s linear infinite' }} />
                <h3 style={{ fontSize: '1.4rem', textTransform: 'uppercase', fontFamily: 'var(--font-serif)', letterSpacing: '0.05em' }}>
                  {processMsg}
                </h3>
              </motion.div>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1.5rem',
                  color: '#fff',
                  maxWidth: '450px',
                  textAlign: 'center',
                  padding: '2rem',
                }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: [0, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <CheckCircle2 size={64} style={{ color: 'var(--accent-green-light)' }} />
                </motion.div>
                <h3 style={{ fontSize: '2rem', textTransform: 'uppercase', fontFamily: 'var(--font-serif)', color: 'var(--accent-gold-light)' }}>
                  Purchase Approved
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  Caliber ownership has been registered on the secure ledger. Your insured vault dispatch courier is preparing allocation registry.
                </p>
                <div
                  style={{
                    backgroundColor: '#101211',
                    border: '1px solid var(--border-color)',
                    padding: '0.6rem 1.2rem',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  TXN: #WC-{txnId}
                </div>
                <Magnetic range={20}>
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
                      marginTop: '1rem',
                    }}
                  >
                    Return to Boutique
                  </button>
                </Magnetic>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes spin {
          100% {
            transform: rotate(360deg);
          }
        }
        @media (max-width: 900px) {
          .cart-grid-responsive {
            grid-template-columns: 1fr !important;
            gap: 3rem !important;
          }
          .cart-item-responsive {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 1rem !important;
          }
          .cart-item-responsive span {
            text-align: left !important;
          }
          .payment-gateway-responsive {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
