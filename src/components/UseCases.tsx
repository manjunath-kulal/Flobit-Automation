import { Users, Code, Briefcase, Rocket, Check } from "lucide-react";
import { motion } from "motion/react";
import { SpotlightCard } from "./SpotlightCard";

const useCases = [
  {
    icon: Users,
    title: "Marketing Teams",
    description: "Automate campaign management, lead nurturing, and social media scheduling.",
    features: ["Campaign automation", "Lead scoring", "Social scheduling"],
  },
  {
    icon: Code,
    title: "Engineering Teams",
    description: "Streamline CI/CD pipelines, incident management, and code review workflows.",
    features: ["CI/CD automation", "Incident response", "Code reviews"],
  },
  {
    icon: Briefcase,
    title: "Sales Teams",
    description: "Automate prospecting, follow-ups, and deal tracking to close more deals faster.",
    features: ["Lead enrichment", "Auto follow-ups", "Deal tracking"],
  },
  {
    icon: Rocket,
    title: "Product Teams",
    description: "Manage feature requests, roadmaps, and user feedback collection automatically.",
    features: ["Feedback collection", "Roadmap updates", "Release notes"],
  },
];

export function UseCases() {
  return (
    <section className="py-20 lg:py-32 bg-background">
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
              Built for every team
            </h2>
            <p className="text-lg text-muted-foreground">
              No matter your role, Flowbit adapts to your workflow.
            </p>
          </motion.div>

          {/* Use cases grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard className="p-6 lg:p-8 group cursor-pointer h-full">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110">
                    <useCase.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:rotate-6" />
                  </div>
                  
                  <h3 className="mb-2 text-xl transition-colors duration-300 group-hover:text-primary">{useCase.title}</h3>
                  
                  <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
                    {useCase.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {useCase.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={featureIndex} 
                        className="flex items-center gap-2 text-sm"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: index * 0.1 + featureIndex * 0.1 }}
                      >
                        <Check className="h-3.5 w-3.5 text-primary flex-shrink-0 transition-transform duration-300 group-hover:scale-125" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}