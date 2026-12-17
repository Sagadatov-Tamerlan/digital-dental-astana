import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  target,
  rel,
  type = 'button',
  strength = 0.24,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * strength;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const sharedProps = {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    style: { x: springX, y: springY },
    whileTap: { scale: 0.97 },
    className: `relative inline-flex items-center justify-center overflow-hidden ${className}`,
  };

  if (href) {
    return (
      <motion.a {...sharedProps} href={href} target={target} rel={rel}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button {...sharedProps} type={type} onClick={onClick}>
      {children}
    </motion.button>
  );
}
