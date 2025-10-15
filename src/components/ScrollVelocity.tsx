import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";

interface ScrollVelocityProps {
  children: React.ReactNode;
  velocity?: number;
  className?: string;
}

export function ScrollVelocity({ children, velocity = 100, className = "" }: ScrollVelocityProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, velocity]);
  const ySpring = useSpring(y, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={targetRef} className={className}>
      <motion.div style={{ y: ySpring }}>{children}</motion.div>
    </div>
  );
}
