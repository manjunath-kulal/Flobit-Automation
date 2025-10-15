import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { MagneticButton } from "./MagneticButton";
import { FloatingOrbs } from "./FloatingOrbs";

export function CTA() {
  return (
    <section className="py-20 lg:py-32 bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.05),transparent_70%)]" />
      
      {/* Floating orbs */}
      <FloatingOrbs />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl">
            Ready to automate your workflow?
          </h2>
          <p className="mb-8 text-lg text-muted-foreground">
            Join thousands of teams already using Flowbit to streamline their processes.
          </p>
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <MagneticButton size="lg" className="group">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton size="lg" variant="outline">
              Book a Demo
            </MagneticButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
