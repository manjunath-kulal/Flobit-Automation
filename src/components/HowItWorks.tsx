import { Sparkles, Workflow, Rocket } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Sparkles,
    step: "01",
    title: "Connect your tools",
    description: "Integrate with your existing apps and services in minutes. No complex setup required.",
  },
  {
    icon: Workflow,
    step: "02",
    title: "Design your workflow",
    description: "Use our visual builder to create custom automation workflows tailored to your needs.",
  },
  {
    icon: Rocket,
    step: "03",
    title: "Watch it run",
    description: "Sit back as AI handles repetitive tasks automatically, saving hours of manual work.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <motion.div 
            className="mx-auto max-w-2xl text-center mb-16 lg:mb-24"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl">
              How it works
            </h2>
            <p className="text-lg text-muted-foreground">
              Get started with workflow automation in three simple steps.
            </p>
          </motion.div>

          {/* Desktop Layout - Three columns with connecting lines */}
          <div className="hidden md:block relative">
            <div className="grid grid-cols-3 gap-8 lg:gap-16 relative">
              {/* Connecting lines */}
              <svg 
                className="absolute top-12 left-0 w-full h-24 pointer-events-none"
                style={{ zIndex: 0 }}
              >
                {/* Line from step 1 to step 2 */}
                <motion.path
                  d="M 16.67% 20 L 50% 60"
                  stroke="hsl(var(--border))"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
                {/* Line from step 2 to step 3 */}
                <motion.path
                  d="M 50% 60 L 83.33% 20"
                  stroke="hsl(var(--border))"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </svg>

              {/* Step 01 */}
              <motion.div 
                className="relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <div className="group">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-muted/50 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                    <Sparkles className="h-7 w-7 text-muted-foreground transition-all duration-300 group-hover:text-primary" />
                  </div>
                  
                  {/* Step label */}
                  <div className="mb-2 text-sm text-muted-foreground">
                    Step 01
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-3 text-xl lg:text-2xl transition-colors duration-300 group-hover:text-primary">
                    Connect your tools
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    Integrate with your existing apps and services in minutes. No complex setup required.
                  </p>
                </div>
              </motion.div>

              {/* Step 02 - Positioned lower */}
              <motion.div 
                className="relative z-10 mt-16"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="group">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-muted/50 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                    <Workflow className="h-7 w-7 text-muted-foreground transition-all duration-300 group-hover:text-primary" />
                  </div>
                  
                  {/* Step label */}
                  <div className="mb-2 text-sm text-muted-foreground">
                    Step 02
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-3 text-xl lg:text-2xl transition-colors duration-300 group-hover:text-primary">
                    Design your workflow
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    Use our visual builder to create custom automation workflows tailored to your needs.
                  </p>
                </div>
              </motion.div>

              {/* Step 03 */}
              <motion.div 
                className="relative z-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <div className="group">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-muted/50 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                    <Rocket className="h-7 w-7 text-muted-foreground transition-all duration-300 group-hover:text-primary" />
                  </div>
                  
                  {/* Step label */}
                  <div className="mb-2 text-sm text-muted-foreground">
                    Step 03
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-3 text-xl lg:text-2xl transition-colors duration-300 group-hover:text-primary">
                    Watch it run
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    Sit back as AI handles repetitive tasks automatically, saving hours of manual work.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Mobile Layout - Vertical stack */}
          <div className="md:hidden space-y-12">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                className="relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="group">
                  {/* Icon */}
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-muted/50 transition-all duration-300 group-hover:bg-primary/10 group-hover:scale-110">
                    <step.icon className="h-7 w-7 text-muted-foreground transition-all duration-300 group-hover:text-primary" />
                  </div>
                  
                  {/* Step label */}
                  <div className="mb-2 text-sm text-muted-foreground">
                    Step {step.step}
                  </div>
                  
                  {/* Title */}
                  <h3 className="mb-3 text-xl transition-colors duration-300 group-hover:text-primary">
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Connecting line for mobile */}
                {index < steps.length - 1 && (
                  <motion.div 
                    className="absolute left-7 top-[calc(100%+1rem)] w-0.5 h-12 bg-border"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                    style={{ transformOrigin: "top" }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
