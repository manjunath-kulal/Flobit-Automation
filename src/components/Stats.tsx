import { motion } from "motion/react";
import { useEffect, useState } from "react";

const stats = [
  {
    value: "2,000+",
    label: "Active teams",
    target: 2000,
  },
  {
    value: "500K+",
    label: "Workflows automated",
    target: 500000,
  },
  {
    value: "10M+",
    label: "Tasks completed",
    target: 10000000,
  },
  {
    value: "99.9%",
    label: "Uptime SLA",
    target: 99.9,
  },
];

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!hasAnimated) return;
    
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, hasAnimated]);

  const formatNumber = (num: number) => {
    if (target >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (target >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onViewportEnter={() => setHasAnimated(true)}
      className="mb-2 text-4xl lg:text-5xl"
    >
      {target < 100 ? count.toFixed(1) : formatNumber(count)}{suffix}
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <motion.div 
                key={index} 
                className="text-center group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <AnimatedCounter 
                  target={stat.target} 
                  suffix={stat.value.includes("%") ? "%" : "+"} 
                />
                <div className="text-sm text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}