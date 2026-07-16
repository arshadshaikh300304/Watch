import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

export default function Counter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const num = parseInt(value, 10) || 0;

  useEffect(() => {
    if (!isInView) return;
    const node = ref.current;
    if (!node) return;

    const controls = animate(0, num, {
      duration: 2.2,
      ease: [0.16, 1, 0.3, 1], // easeOutExpo
      onUpdate(latest) {
        node.textContent = Math.floor(latest).toLocaleString() + suffix;
      }
    });

    return () => controls.stop();
  }, [num, suffix, isInView]);

  return <span ref={ref}>0{suffix}</span>;
}
