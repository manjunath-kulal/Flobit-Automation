import { motion } from "motion/react";

export function FloatingOrbs() {
  const orbs = [
    {
      size: "w-72 h-72",
      color: "bg-purple-500/20",
      position: "top-0 -left-20",
      delay: 0,
      duration: 20,
    },
    {
      size: "w-96 h-96",
      color: "bg-blue-500/20",
      position: "top-40 -right-20",
      delay: 2,
      duration: 25,
    },
    {
      size: "w-80 h-80",
      color: "bg-indigo-500/20",
      position: "bottom-20 left-1/4",
      delay: 1,
      duration: 22,
    },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {orbs.map((orb, index) => (
        <motion.div
          key={index}
          className={`absolute ${orb.size} ${orb.color} ${orb.position} rounded-full blur-3xl`}
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: orb.duration,
            delay: orb.delay,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
