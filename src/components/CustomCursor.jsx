import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 40, stiffness: 300, mass: 0.4 };
  const cursorRingX = useSpring(cursorX, springConfig);
  const cursorRingY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Hide custom cursor on touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'BUTTON' ||
        target.tagName === 'A' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.interactive-hover');

      setHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [visible, cursorX, cursorY]);

  if (!visible) return null;

  return (
    <>
      <motion.div
        className="custom-cursor-dot"
        style={{
          x: cursorX,
          y: cursorY,
        }}
      />
      <motion.div
        className="custom-cursor-ring"
        style={{
          x: cursorRingX,
          y: cursorRingY,
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          borderColor: hovered ? 'var(--accent-gold-light)' : 'rgba(197, 168, 128, 0.3)',
          backgroundColor: hovered ? 'rgba(197, 168, 128, 0.08)' : 'rgba(197, 168, 128, 0.01)',
          boxShadow: hovered ? 'var(--gold-glow)' : 'none',
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 22 }}
      />
    </>
  );
}
