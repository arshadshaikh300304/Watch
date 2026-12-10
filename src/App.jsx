import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ShoppingBag, Heart, Compass, ShieldCheck, Mail, MapPin, User, Menu, X } from 'lucide-react';
import Lenis from 'lenis';
import './App.css';
import { WATCHES } from './data/watches';

// Import Custom Components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Particles from './components/Particles';
import Hero from './components/Hero';
import BrandCarousel from './components/BrandCarousel';
import StickyStackingSection from './components/StickyStackingSection';
import ScrollWatchShowcase from './components/ScrollWatchShowcase';
import WatchShowcaseBanner from './components/WatchShowcaseBanner';
import ProductFilters from './components/ProductFilters';
import QuickViewModal from './components/QuickViewModal';
import TestimonialCarousel from './components/TestimonialCarousel';
import CartPanel from './components/CartPanel';
import Counter from './components/Counter';
import Magnetic from './components/Magnetic';

// Import Full Route Pages
import WishlistPage from './components/WishlistPage';
import CartPage from './components/CartPage';
import LoginPage from './components/LoginPage';

export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [currentPage, setCurrentPage] = useState('home'); // home | wishlist | cart | login
  const [user, setUser] = useState({ loggedIn: false, name: '' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [quickViewWatch, setQuickViewWatch] = useState(null);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  // Animation states for flying watch and cart badge vibration
  const [cartShake, setCartShake] = useState(false);
  const [flyItems, setFlyItems] = useState([]);

  const cartBtnRef = useRef(null);

  // Scroll Progress logic for header indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    if (!loaded) return;

    let lenis;
    // Only run smooth scroll on home page, reset on other pages to prevent height bugs
    if (currentPage === 'home') {
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 1.0,
        touchMultiplier: 1.2,
      });

      const raf = (time) => {
        lenis.raf(time);
        requestAnimationFrame(raf);
      };

      requestAnimationFrame(raf);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      if (lenis) lenis.destroy();
    };
  }, [loaded, currentPage]);

  const scrollToBoutique = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const el = document.getElementById('collections-boutique');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  // Add to cart with flying watch effect
  const handleAddToCart = (watch, startPos) => {
    if (cartBtnRef.current) {
      const cartRect = cartBtnRef.current.getBoundingClientRect();
      const endPos = {
        x: cartRect.left + cartRect.width / 2,
        y: cartRect.top + cartRect.height / 2,
      };

      const flyId = Date.now();
      
      // Inject flying watch particle
      setFlyItems((prev) => [...prev, { id: flyId, startPos, endPos, image: watch.image }]);

      // Complete flight path and increment badge
      setTimeout(() => {
        setFlyItems((prev) => prev.filter((item) => item.id !== flyId));

        setCartItems((prev) => {
          const existing = prev.find((item) => item.watch.id === watch.id);
          if (existing) {
            return prev.map((item) =>
              item.watch.id === watch.id ? { ...item, quantity: item.quantity + 1 } : item
            );
          }
          return [...prev, { watch, quantity: 1 }];
        });

        // Trigger cart icon shake vibration
        setCartShake(true);
        setTimeout(() => setCartShake(false), 600);
      }, 750);
    } else {
      // Fallback: just add item
      setCartItems((prev) => {
        const existing = prev.find((item) => item.watch.id === watch.id);
        if (existing) {
          return prev.map((item) =>
            item.watch.id === watch.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { watch, quantity: 1 }];
      });
    }
  };

  const handleRemoveFromCart = (watchId) => {
    setCartItems((prev) => prev.filter((item) => item.watch.id !== watchId));
  };

  const handleToggleWishlist = (watchId) => {
    setWishlist((prev) =>
      prev.includes(watchId) ? prev.filter((id) => id !== watchId) : [...prev, watchId]
    );
  };

  const handleQuickView = (watch) => {
    setQuickViewWatch(watch);
    setQuickViewOpen(true);
  };

  // Shared route page transition configuration
  const pageVariants = {
    initial: { opacity: 0, scale: 0.96, y: 35, filter: 'blur(8px)' },
    animate: { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' },
    exit: { opacity: 0, scale: 0.96, y: -35, filter: 'blur(8px)' },
  };

  const pageTransition = {
    duration: 0.6,
    ease: [0.16, 1, 0.3, 1], // premium cubic-bezier easeOutExpo
  };

  return (
    <>
      {/* Page Preloader */}
      <Preloader onComplete={() => setLoaded(true)} />

      {loaded && (
        <div className="luxury-site-wrapper">
          {/* Top Scroll Progress Indicator (only on Home page) */}
          {currentPage === 'home' && <motion.div className="scroll-progress-bar" style={{ scaleX }} />}

          {/* Background Canvas Particles */}
          <Particles />

          {/* Interactive Mouse Cursor */}
          <CustomCursor />

          {/* Header Bar */}
          <motion.header
            initial={{ y: -70, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              height: '90px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 8%',
              zIndex: 900,
              backgroundColor: 'rgba(9, 10, 9, 0.85)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border-color)',
            }}
          >
            {/* Logo */}
            <div
              style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}
              onClick={() => setCurrentPage('home')}
            >
              <Compass size={22} style={{ color: 'var(--accent-gold)' }} />
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.4rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--text-primary)',
                }}
              >
                Watch&Co.
              </h1>
            </div>

            {/* Navigation Links */}
            <nav style={{ display: 'flex', gap: '3rem' }} className="nav-desktop-links">
              {['Showrooms', 'Boutique', 'Heritage', 'Testimonials'].map((link) => {
                const targetId =
                  link === 'Showrooms'
                    ? 'collections-stack'
                    : link === 'Boutique'
                    ? 'collections-boutique'
                    : link === 'Heritage'
                    ? 'collections-stack'
                    : 'testimonials-section';
                return (
                  <button
                    key={link}
                    onClick={() => {
                      setCurrentPage('home');
                      setTimeout(() => {
                        const el = document.getElementById(targetId);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }, 150);
                    }}
                    style={{
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: currentPage === 'home' ? 'var(--text-secondary)' : 'var(--text-muted)',
                      transition: 'color 0.3s',
                      fontWeight: 500,
                    }}
                  >
                    {link}
                  </button>
                );
              })}
            </nav>

            {/* Toolbar Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              {/* Account Sign In */}
              <Magnetic range={35}>
                <button
                  onClick={() => setCurrentPage('login')}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                    color: currentPage === 'login' ? 'var(--accent-gold)' : user.loggedIn ? 'var(--accent-gold-light)' : 'var(--text-primary)',
                    padding: '0.5rem',
                    transition: 'color 0.3s',
                  }}
                >
                  <User size={20} />
                  {user.loggedIn && (
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                      {user.name}
                    </span>
                  )}
                </button>
              </Magnetic>

              {/* Wishlist Indicator */}
              <Magnetic range={35}>
                <button
                  onClick={() => setCurrentPage('wishlist')}
                  style={{
                    position: 'relative',
                    color: currentPage === 'wishlist' ? 'var(--accent-gold)' : wishlist.length > 0 ? 'var(--accent-green-light)' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.5rem',
                    transition: 'color 0.3s',
                  }}
                >
                  <Heart size={20} fill={wishlist.length > 0 ? 'var(--accent-green)' : 'none'} />
                  {wishlist.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        backgroundColor: 'var(--accent-green)',
                        color: '#fff',
                        borderRadius: '50%',
                        fontSize: '0.6rem',
                        fontWeight: 'bold',
                        width: '15px',
                        height: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {wishlist.length}
                    </motion.span>
                  )}
                </button>
              </Magnetic>

              {/* Shopping Cart Drawer Trigger */}
              <Magnetic range={35}>
                <button
                  ref={cartBtnRef}
                  onClick={() => {
                    setCurrentPage('cart');
                  }}
                  style={{
                    position: 'relative',
                    color: currentPage === 'cart' ? 'var(--accent-gold)' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '0.5rem',
                    transition: 'color 0.3s',
                  }}
                >
                  <motion.div
                    animate={cartShake ? { rotate: [-10, 10, -10, 5, -5, 0], scale: [1, 1.25, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    <ShoppingBag size={20} />
                  </motion.div>
                  {cartItems.length > 0 && (
                    <motion.span
                      animate={cartShake ? { scale: [1, 1.3, 1] } : {}}
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        backgroundColor: 'var(--accent-gold)',
                        color: 'var(--bg-primary)',
                        borderRadius: '50%',
                        fontSize: '0.6rem',
                        fontWeight: 'bold',
                        width: '15px',
                        height: '15px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                    </motion.span>
                  )}
                </button>
              </Magnetic>

              {/* Mobile Menu Toggle Button */}
              <button
                className="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                style={{
                  display: 'none',
                  color: 'var(--text-primary)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0.5rem',
                  transition: 'color 0.3s',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </motion.header>

          {/* Mobile Menu Panel */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: 'fixed',
                  top: '90px',
                  left: 0,
                  right: 0,
                  backgroundColor: 'rgba(9, 10, 9, 0.98)',
                  backdropFilter: 'blur(20px)',
                  zIndex: 899,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '2rem',
                  padding: '3rem 2rem',
                  borderBottom: '1px solid var(--border-color)',
                  overflow: 'hidden',
                }}
              >
                {['Showrooms', 'Boutique', 'Heritage', 'Testimonials'].map((link) => {
                  const targetId =
                    link === 'Showrooms'
                      ? 'collections-stack'
                      : link === 'Boutique'
                      ? 'collections-boutique'
                      : link === 'Heritage'
                      ? 'collections-stack'
                      : 'testimonials-section';
                  return (
                    <motion.button
                      key={link}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setCurrentPage('home');
                        setTimeout(() => {
                          const el = document.getElementById(targetId);
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }, 150);
                      }}
                      style={{
                        fontSize: '1.1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.2em',
                        color: 'var(--text-primary)',
                        fontWeight: 500,
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                      }}
                    >
                      {link}
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Flying Watch Portal elements */}
          <AnimatePresence>
            {flyItems.map((item) => (
              <motion.div
                key={item.id}
                initial={{
                  position: 'fixed',
                  left: item.startPos.x,
                  top: item.startPos.y,
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  x: '-50%',
                  y: '-50%',
                  zIndex: 9999,
                  opacity: 1,
                  scale: 1,
                  boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                }}
                animate={{
                  left: item.endPos.x,
                  top: item.endPos.y,
                  opacity: [1, 0.9, 0.4, 0],
                  scale: [1, 0.5, 0.25, 0.1],
                  rotate: 360,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  backgroundColor: '#050505',
                  overflow: 'hidden',
                  border: '1px solid var(--accent-gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={item.image}
                  alt="flying watch"
                  style={{ width: '80%', height: '80%', objectFit: 'contain' }}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Page Routing Container */}
          <AnimatePresence mode="wait">
            {currentPage === 'home' && (
              <motion.div
                key="home"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                {/* Hero Section */}
                <Hero onExploreClick={scrollToBoutique} />

                {/* Infinite Brands Marquee */}
                <BrandCarousel />

                {/* Stacking Showrooms Section */}
                <StickyStackingSection />

                {/* Scroll Watch Showcase */}
                <ScrollWatchShowcase />

                {/* Panoramic Elements Showcase Banner */}
                <WatchShowcaseBanner />

                {/* Boutique Store Grid */}
                <ProductFilters
                  onAddToCart={handleAddToCart}
                  onQuickView={handleQuickView}
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                />

                {/* Statistics Section (Spring number counters) */}
                <section
                  style={{
                    padding: '8rem 8%',
                    backgroundColor: 'var(--bg-secondary)',
                    borderTop: '1px solid var(--border-color)',
                    borderBottom: '1px solid var(--border-color)',
                    position: 'relative',
                    zIndex: 5,
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                      gap: '4rem',
                      textAlign: 'center',
                    }}
                  >
                    {[
                      { label: 'Luxury Brands', value: '10', suffix: '+' },
                      { label: 'Premium Watches', value: '500', suffix: '+' },
                      { label: 'Happy Customers', value: '20000', suffix: 'K+' },
                      { label: 'Years Experience', value: '15', suffix: '+' },
                    ].map((stat, idx) => (
                      <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <span
                          style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '3.2rem',
                            fontWeight: 'bold',
                            color: 'var(--accent-gold-light)',
                          }}
                        >
                          <Counter value={stat.value} suffix={stat.suffix} />
                        </span>
                        <span
                          style={{
                            fontSize: '0.8rem',
                            textTransform: 'uppercase',
                            letterSpacing: '0.2em',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Testimonial Section */}
                <div id="testimonials-section">
                  <TestimonialCarousel />
                </div>

                {/* Newsletter Section */}
                <section
                  style={{
                    padding: '8rem 8%',
                    position: 'relative',
                    zIndex: 5,
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
                    whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8 }}
                    style={{
                      width: '100%',
                      maxWidth: '900px',
                      backgroundColor: 'var(--bg-tertiary)',
                      borderRadius: '24px',
                      border: '1px solid var(--border-color)',
                      padding: '4.5rem 3rem',
                      textAlign: 'center',
                      boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        width: '300px',
                        height: '300px',
                        right: '-50px',
                        bottom: '-50px',
                        background: 'radial-gradient(circle, rgba(var(--accent-green-rgb), 0.15) 0%, transparent 60%)',
                        filter: 'blur(35px)',
                        pointerEvents: 'none',
                      }}
                    />
                    <Mail size={32} style={{ color: 'var(--accent-gold)', marginBottom: '1.5rem' }} />
                    <h2
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '2.5rem',
                        color: 'var(--text-primary)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '1rem',
                      }}
                    >
                      Join the Watch&Co. Register
                    </h2>
                    <p
                      style={{
                        color: 'var(--text-secondary)',
                        maxWidth: '550px',
                        margin: '0 auto 2.5rem auto',
                        lineHeight: 1.6,
                        fontSize: '0.95rem',
                      }}
                    >
                      Subscribe to receive private invitations to heritage showcases, early allocation of limited-edition releases, and curated collector insights.
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        gap: '1rem',
                        maxWidth: '500px',
                        margin: '0 auto',
                        flexWrap: 'wrap',
                        position: 'relative',
                        zIndex: 4,
                      }}
                    >
                      <input
                        type="email"
                        placeholder="Enter your email address"
                        style={{
                          flex: 1,
                          minWidth: '240px',
                          padding: '1.1rem 1.5rem',
                          backgroundColor: 'rgba(5, 5, 5, 0.6)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          borderRadius: '4px',
                          color: '#fff',
                          fontFamily: 'inherit',
                          outline: 'none',
                          transition: 'border-color 0.3s',
                        }}
                        onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-gold)')}
                        onBlur={(e) => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
                      />
                      <Magnetic range={20}>
                        <button
                          className="newsletter-submit-btn interactive-hover"
                          style={{
                            padding: '1.1rem 2rem',
                            backgroundColor: 'var(--accent-gold)',
                            color: 'var(--bg-primary)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.15em',
                            fontWeight: 700,
                            borderRadius: '4px',
                            transition: 'all 0.3s',
                          }}
                        >
                          Request Invite
                        </button>
                      </Magnetic>
                    </div>
                  </motion.div>
                </section>
              </motion.div>
            )}

            {currentPage === 'wishlist' && (
              <motion.div
                key="wishlist"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <WishlistPage
                  wishlist={wishlist}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                  onQuickView={handleQuickView}
                  onGoHome={() => setCurrentPage('home')}
                />
              </motion.div>
            )}

            {currentPage === 'cart' && (
              <motion.div
                key="cart"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <CartPage
                  cartItems={cartItems}
                  onRemove={handleRemoveFromCart}
                  setCartItems={setCartItems}
                  onGoHome={() => setCurrentPage('home')}
                />
              </motion.div>
            )}

            {currentPage === 'login' && (
              <motion.div
                key="login"
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
              >
                <LoginPage
                  onLoginSuccess={(name) => {
                    setUser({ loggedIn: true, name });
                    setCurrentPage('home');
                  }}
                  onGoHome={() => setCurrentPage('home')}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Global Footer */}
          <footer
            style={{
              padding: '6rem 8% 3rem 8%',
              backgroundColor: '#030303',
              borderTop: '1px solid var(--border-color)',
              position: 'relative',
              zIndex: 5,
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '4rem',
                marginBottom: '4rem',
              }}
            >
              {/* Brand Col */}
              <div style={{ textAlign: 'left' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    color: 'var(--text-primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    marginBottom: '1.5rem',
                    fontSize: '1.25rem',
                  }}
                >
                  Watch&Co.
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                  An authentic destination for horology enthusiasts, watch collectors, and connoisseurs of luxury calibers. Established 2011.
                </p>
              </div>
              {/* Collections Col */}
              <div style={{ textAlign: 'left' }}>
                <h4
                  style={{
                    color: 'var(--accent-gold-light)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: '1.5rem',
                  }}
                >
                  Signature Houses
                </h4>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.8rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span>Rolex Chronometers</span>
                  <span>Patek Philippe Perpetual</span>
                  <span>Audemars Piguet Skeleton</span>
                  <span>Vacheron Constantin Grand</span>
                </div>
              </div>
              {/* Contact Col */}
              <div style={{ textAlign: 'left' }}>
                <h4
                  style={{
                    color: 'var(--accent-gold-light)',
                    fontSize: '0.9rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.15em',
                    marginBottom: '1.5rem',
                  }}
                >
                  Maison Address
                </h4>
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.8rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <MapPin size={14} style={{ color: 'var(--accent-gold)' }} />
                    <span>742 Fifth Avenue, New York, NY</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <ShieldCheck size={14} style={{ color: 'var(--accent-gold)' }} />
                    <span>Insured vault allocations</span>
                  </div>
                </div>
              </div>
            </motion.div>
            {/* Bottom copyright info */}
            <div
              style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.03)',
                paddingTop: '2rem',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
              }}
            >
              <span>© {new Date().getFullYear()} Watch&Co. Horology. All rights reserved.</span>
              <div style={{ display: 'flex', gap: '1.5rem' }}>
                <span>Privacy Allocation</span>
                <span>Insured Terms</span>
              </div>
            </div>
          </footer>

          {/* Quick View / 3D Watch Showcase Modal */}
          <QuickViewModal
            watch={quickViewWatch}
            isOpen={quickViewOpen}
            onClose={() => setQuickViewOpen(false)}
            onAddToCart={handleAddToCart}
            isWishlisted={quickViewWatch ? wishlist.includes(quickViewWatch.id) : false}
            onToggleWishlist={handleToggleWishlist}
            allWatches={WATCHES}
            onSelectWatch={handleQuickView}
          />

          {/* Slide-out Cart Panel */}
          <CartPanel
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cartItems}
            onRemove={handleRemoveFromCart}
            onCheckout={() => {
              setCartOpen(false);
              setCurrentPage('cart');
            }}
          />
        </div>
      )}

      <style>{`
        .nav-desktop-links button {
          cursor: pointer;
        }
        .nav-desktop-links button:hover {
          color: var(--accent-gold-light);
        }
        .newsletter-submit-btn:hover {
          background-color: var(--accent-gold-light);
          box-shadow: 0 5px 15px rgba(197, 168, 128, 0.35);
        }
        @media (max-width: 900px) {
          .nav-desktop-links {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
          }
        }
        @media (max-width: 480px) {
          header h1 {
            font-size: 1.15rem !important;
            letter-spacing: 0.1em !important;
          }
          header {
            padding: 0 4% !important;
          }
        }
      `}</style>
    </>
  );
}