import { motion } from "motion/react";
import { LucideIcon } from "lucide-react";

interface BentoCardProps {
  name: string;
  icon: LucideIcon;
  index: number;
}

export function BentoCard({ name, icon: Icon, index }: BentoCardProps) {
  return (
    <motion.div
      className="group relative rounded-lg border border-border bg-card p-6 text-center transition-all duration-300 hover:border-primary/30 hover:shadow-lg cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <p className="text-sm text-foreground/80 group-hover:text-foreground transition-colors duration-300">
          {name}
        </p>
      </div>
    </motion.div>
  );
}
