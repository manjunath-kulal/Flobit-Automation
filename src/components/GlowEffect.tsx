import { motion } from "motion/react";

interface GlowEffectProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

export function GlowEffect({ 
  children, 
  className = "", 
  glowColor = "rgba(99,102,241,0.5)" 
}: GlowEffectProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      whileHover="hover"
      initial="initial"
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-lg blur-xl -z-10"
        variants={{
          initial: { opacity: 0, scale: 0.8 },
          hover: { opacity: 1, scale: 1.05 },
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(circle, ${glowColor}, transparent 70%)`,
        }}
      />
      
      {children}
    </motion.div>
  );
}
