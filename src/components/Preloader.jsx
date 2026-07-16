import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // Accelerate loading as we get closer to 100
      const increment = Math.max(1, Math.floor((100 - current) * 0.15));
      current += increment;
      
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsFinished(true);
          setTimeout(onComplete, 800); // let fade exit transition finish
        }, 300);
      }
      setProgress(current);
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  // Circumference of our circle is 2 * Math.PI * 54 = 339.29
  const strokeDashoffset = 339.29 - (339.29 * progress) / 100;

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="preloader-container"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            scale: 1.05,
            filter: 'blur(15px)',
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg className="preloader-circle-svg">
              <circle cx="60" cy="60" r="54" className="preloader-circle-bg" />
              <circle
                cx="60"
                cy="60"
                r="54"
                className="preloader-circle-progress"
                style={{ strokeDashoffset }}
              />
            </svg>
            <div style={{ position: 'absolute' }} className="preloader-number">
              {progress}%
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              fontWeight: 500
            }}
          >
            HAUTE HORLOGERIE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
