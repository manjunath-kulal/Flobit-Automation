import { motion } from "motion/react";
import { SpotlightCard } from "./SpotlightCard";

const testimonials = [
  {
    quote: "Flowbit has transformed how our team operates. We've automated 80% of our repetitive tasks and can now focus on strategic work that actually moves the needle.",
    author: "Sarah Chen",
    role: "VP of Operations",
    company: "TechCorp",
  },
  {
    quote: "The AI-powered workflows are incredibly intuitive. What used to take our team days now happens automatically in minutes. It's like having an extra team member.",
    author: "Michael Rodriguez",
    role: "Engineering Lead",
    company: "DataFlow Inc",
  },
  {
    quote: "We've seen a 3x increase in productivity since implementing Flowbit. The ROI was evident within the first month. Couldn't imagine working without it now.",
    author: "Emma Thompson",
    role: "Product Manager",
    company: "StartupLabs",
  },
];

export function Testimonials() {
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
              Loved by product teams
            </h2>
            <p className="text-lg text-muted-foreground">
              See what our customers have to say about Flowbit.
            </p>
          </motion.div>

          {/* Testimonials grid */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <SpotlightCard className="p-6 cursor-pointer group h-full flex flex-col justify-between">
                  <p className="mb-6 text-sm leading-relaxed transition-colors duration-300 group-hover:text-foreground">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-muted to-muted/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <span className="text-sm">
                        {testimonial.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm">{testimonial.author}</div>
                      <div className="text-xs text-muted-foreground">
                        {testimonial.role} · {testimonial.company}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}