import { 
  Database, 
  Mail, 
  MessageSquare, 
  Calendar, 
  FileText, 
  BarChart3,
  Cloud,
  Zap,
  Users
} from "lucide-react";
import { motion } from "motion/react";
import { BentoCard } from "./BentoCard";

const integrations = [
  { name: "Databases", icon: Database },
  { name: "Email", icon: Mail },
  { name: "Messaging", icon: MessageSquare },
  { name: "Calendar", icon: Calendar },
  { name: "Documents", icon: FileText },
  { name: "Analytics", icon: BarChart3 },
  { name: "Cloud Storage", icon: Cloud },
  { name: "Automation", icon: Zap },
  { name: "CRM", icon: Users },
];

export function Integrations() {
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
              Connect your entire tech stack
            </h2>
            <p className="text-lg text-muted-foreground">
              Connect Flowbit with the tools you already use every day.
            </p>
          </motion.div>

          {/* Integrations grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6">
            {integrations.map((integration, index) => (
              <BentoCard
                key={index}
                name={integration.name}
                icon={integration.icon}
                index={index}
              />
            ))}
          </div>

          {/* CTA */}
          <motion.div 
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-sm text-muted-foreground">
              And 200+ more integrations.{" "}
              <a href="#" className="text-foreground underline underline-offset-4 hover:no-underline transition-colors duration-300 hover:text-primary">
                View all integrations
              </a>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}