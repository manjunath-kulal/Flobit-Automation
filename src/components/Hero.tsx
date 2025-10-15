import { ArrowRight } from "lucide-react";
import { DashboardMockup } from "./DashboardMockup";
import { motion } from "motion/react";
import { AnimatedText } from "./AnimatedText";
import { FloatingOrbs } from "./FloatingOrbs";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Animated background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_35%_at_50%_45%,rgba(99,102,241,0.03),transparent)]" />
      
      {/* Floating gradient orbs */}
      <FloatingOrbs />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-16 pb-12 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-32">
          {/* Content wrapper */}
          <div className="mx-auto max-w-7xl">
            {/* Main content */}
            <div className="mx-auto max-w-3xl text-center">
              {/* Headline */}
              <AnimatedText 
                text="Automate your work, amplify your results"
                className="mb-6 text-4xl tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
              />

              {/* Subtext */}
              <motion.p 
                className="mb-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Flowbit uses AI to handle repetitive tasks so your team can focus on what really matters.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div 
                className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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

              {/* Social proof */}
              <motion.p 
                className="text-sm text-muted-foreground"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Trusted by <span className="text-foreground">2,000+ teams</span> worldwide
              </motion.p>
            </div>

            {/* Dashboard mockup */}
            <motion.div 
              className="mt-16 sm:mt-20 lg:mt-28"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
            >
              <DashboardMockup />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
