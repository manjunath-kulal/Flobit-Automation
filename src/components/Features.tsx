import { Zap, Shield, BarChart3, Clock } from "lucide-react";
import { motion } from "motion/react";
import { SpotlightCard } from "./SpotlightCard";

const features = [
  {
    icon: Zap,
    title: "Tailored workflows",
    description: "Build custom automation workflows that adapt to your team's unique processes and requirements.",
  },
  {
    icon: Shield,
    title: "Milestones",
    description: "Break projects down into achievable milestones to track progress across teams and departments.",
  },
  {
    icon: BarChart3,
    title: "Cross-team projects",
    description: "Collaborate across different teams and departments with unified project management tools.",
  },
  {
    icon: Clock,
    title: "Progress insights",
    description: "Track metrics, identify bottlenecks, and improve your team's productivity over time.",
  },
];

export function Features() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Section header */}
          <motion.div 
            className="mx-auto max-w-2xl text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-4 text-3xl sm:text-4xl lg:text-5xl">
              Everything you need to automate
            </h2>
            <p className="text-lg text-muted-foreground">
              Flowbit is the fit-for-purpose tool for planning and building modern software products.
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard className="flex flex-col group cursor-pointer p-6 h-full">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <feature.icon className="h-5 w-5 text-primary transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="mb-2 text-lg transition-colors duration-300 group-hover:text-primary">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
