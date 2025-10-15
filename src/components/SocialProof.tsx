import { motion } from "motion/react";
import { TypeWriter } from "./TypeWriter";

const companies = ["startups", "enterprises", "agencies", "SaaS companies", "tech teams"];

export function SocialProof() {
  return (
    <section className="py-12 border-y border-border bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <motion.p 
            className="text-center text-sm text-muted-foreground mb-4"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Powering the world's best product teams.
          </motion.p>
          <motion.p 
            className="text-center text-sm text-muted-foreground"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Trusted by <TypeWriter words={companies} className="text-foreground" />
          </motion.p>
        </div>
      </div>
    </section>
  );
}
