import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Lock, Mail, Compass, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import Magnetic from './Magnetic';

export default function LoginPage({ onLoginSuccess, onGoHome }) {
  const [isLoginTab, setIsLoginTab] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!isLoginTab && !formData.name) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (formData.password.length < 6) {
      setErrorMsg('Security caliber key must be at least 6 digits.');
      return;
    }

    setIsLoading(true);

    // Simulate luxury authentication process
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLoginSuccess(isLoginTab ? formData.email.split('@')[0] : formData.name);
      }, 1800);
    }, 1500);
  };

  return (
    <div
      className="login-page-container"
      style={{
        padding: '8rem 8% 6rem 8%',
        minHeight: '90vh',
        backgroundColor: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'column',
      }}
    >
      {/* Back button */}
      <div style={{ alignSelf: 'flex-start', maxWidth: '480px', margin: '0 auto 2rem auto', width: '100%', textAlign: 'left' }}>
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
            <ArrowLeft size={14} /> Back to Catalog
          </button>
        </Magnetic>
      </div>

      {/* Auth Card */}
      <div
        className="auth-card-container"
        style={{
          width: '100%',
          maxWidth: '460px',
          backgroundColor: 'var(--bg-secondary)',
          border: '1px solid var(--border-color)',
          borderRadius: '20px',
          padding: '3rem 2.5rem',
          boxShadow: '0 25px 55px rgba(0,0,0,0.6)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-80px',
            right: '-80px',
            width: '250px',
            height: '250px',
            background: 'radial-gradient(circle, rgba(194, 160, 93, 0.05) 0%, transparent 70%)',
            filter: 'blur(30px)',
            pointerEvents: 'none',
          }}
        />

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="auth-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
            >
              {/* Logo Header */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                <Compass size={28} style={{ color: 'var(--accent-gold)' }} />
                <h2 style={{ fontSize: '1.4rem', textTransform: 'uppercase', color: '#fff', letterSpacing: '0.1em' }}>
                  Maison Account
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                  Register ownership registry and view allocations.
                </p>
              </div>

              {/* Slider Tabs */}
              <div
                style={{
                  display: 'flex',
                  position: 'relative',
                  backgroundColor: 'rgba(5,5,5,0.6)',
                  borderRadius: '6px',
                  padding: '3px',
                  border: '1px solid rgba(255,255,255,0.03)',
                }}
              >
                {/* Active slider highlight */}
                <motion.div
                  layoutId="authSliderTab"
                  style={{
                    position: 'absolute',
                    top: '3px',
                    bottom: '3px',
                    left: isLoginTab ? '3px' : '50%',
                    right: isLoginTab ? '50%' : '3px',
                    backgroundColor: 'var(--accent-gold)',
                    borderRadius: '4px',
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                />
                <button
                  onClick={() => {
                    setIsLoginTab(true);
                    setErrorMsg('');
                  }}
                  style={{
                    flex: 1,
                    padding: '0.6rem 0',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: 600,
                    color: isLoginTab ? 'var(--bg-primary)' : 'var(--text-secondary)',
                    zIndex: 2,
                    transition: 'color 0.3s',
                  }}
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    setIsLoginTab(false);
                    setErrorMsg('');
                  }}
                  style={{
                    flex: 1,
                    padding: '0.6rem 0',
                    fontSize: '0.75rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    fontWeight: 600,
                    color: !isLoginTab ? 'var(--bg-primary)' : 'var(--text-secondary)',
                    zIndex: 2,
                    transition: 'color 0.3s',
                  }}
                >
                  Register
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                <AnimatePresence mode="popLayout">
                  {/* Name field (Only for Register) */}
                  {!isLoginTab && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}
                    >
                      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <User size={16} style={{ position: 'absolute', left: '1.2rem', color: 'var(--text-muted)' }} />
                        <input
                          type="text"
                          placeholder="Your Name"
                          required={!isLoginTab}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '0.9rem 1.2rem 0.9rem 2.8rem',
                            backgroundColor: 'rgba(5, 5, 5, 0.6)',
                            border: '1px solid rgba(255,255,255,0.06)',
                            borderRadius: '4px',
                            color: '#fff',
                            fontSize: '0.85rem',
                            outline: 'none',
                          }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Email field */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Mail size={16} style={{ position: 'absolute', left: '1.2rem', color: 'var(--text-muted)' }} />
                    <input
                      type="email"
                      placeholder="Secure Email Address"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.9rem 1.2rem 0.9rem 2.8rem',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.85rem',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                {/* Password field */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <Lock size={16} style={{ position: 'absolute', left: '1.2rem', color: 'var(--text-muted)' }} />
                    <input
                      type="password"
                      placeholder="Security Caliber Key (Password)"
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.9rem 1.2rem 0.9rem 2.8rem',
                        backgroundColor: 'rgba(5, 5, 5, 0.6)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.85rem',
                        outline: 'none',
                      }}
                    />
                  </div>
                </div>

                {/* Error message */}
                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ fontSize: '0.75rem', color: '#ff6b6b', textAlign: 'left' }}
                  >
                    {errorMsg}
                  </motion.div>
                )}

                {/* Submit button */}
                <Magnetic range={25}>
                  <button
                    type="submit"
                    disabled={isLoading}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      backgroundColor: 'var(--accent-gold)',
                      color: 'var(--bg-primary)',
                      fontWeight: 700,
                      borderRadius: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.15em',
                      fontSize: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.6rem',
                      boxShadow: 'var(--gold-glow-strong)',
                    }}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 size={15} style={{ animation: 'spin 1s linear infinite' }} />
                        Synchronizing...
                      </>
                    ) : (
                      isLoginTab ? 'Authenticate Session' : 'Create Registry Ledger'
                    )}
                  </button>
                </Magnetic>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="auth-success"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem', textAlign: 'center', padding: '1rem 0' }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.2, 1] }}
                transition={{ duration: 0.4 }}
              >
                <CheckCircle2 size={54} style={{ color: 'var(--accent-green-light)' }} />
              </motion.div>
              <h3 style={{ fontSize: '1.5rem', textTransform: 'uppercase', color: 'var(--accent-gold-light)', fontFamily: 'var(--font-serif)' }}>
                Session Authorized
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                Welcome back to Watch&Co. Private Ledger ownership dashboard synchronized successfully.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes spin {
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
