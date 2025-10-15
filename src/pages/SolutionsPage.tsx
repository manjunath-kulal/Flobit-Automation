import { 
  Building2, 
  ShoppingCart, 
  Heart, 
  GraduationCap,
  Briefcase,
  Smartphone,
  TrendingUp,
  Users,
  CheckCircle2
} from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "../components/ui/badge";
import { SpotlightCard } from "../components/SpotlightCard";
import { CTA } from "../components/CTA";
import { MagneticButton } from "../components/MagneticButton";
import { Testimonials } from "../components/Testimonials";

const industries = [
  {
    icon: ShoppingCart,
    name: "E-commerce",
    description: "Automate order processing, inventory management, and customer communications",
    benefits: [
      "Sync orders across platforms",
      "Automated inventory updates",
      "Customer notification workflows",
      "Order fulfillment tracking"
    ],
    color: "from-blue-500/10 to-cyan-500/10"
  },
  {
    icon: Briefcase,
    name: "Marketing",
    description: "Streamline campaigns, lead nurturing, and social media management",
    benefits: [
      "Lead scoring and routing",
      "Multi-channel campaign automation",
      "Social media scheduling",
      "Performance reporting"
    ],
    color: "from-purple-500/10 to-pink-500/10"
  },
  {
    icon: Users,
    name: "Sales",
    description: "Accelerate your sales process from lead to close",
    benefits: [
      "CRM data synchronization",
      "Automated follow-ups",
      "Deal pipeline automation",
      "Sales activity tracking"
    ],
    color: "from-green-500/10 to-emerald-500/10"
  },
  {
    icon: Heart,
    name: "Healthcare",
    description: "Improve patient care with automated administrative tasks",
    benefits: [
      "Appointment scheduling",
      "Patient reminders",
      "Records management",
      "Billing automation"
    ],
    color: "from-red-500/10 to-orange-500/10"
  },
  {
    icon: GraduationCap,
    name: "Education",
    description: "Enhance learning experiences and administrative efficiency",
    benefits: [
      "Student enrollment workflows",
      "Course material distribution",
      "Grade synchronization",
      "Parent communication"
    ],
    color: "from-indigo-500/10 to-blue-500/10"
  },
  {
    icon: Building2,
    name: "Real Estate",
    description: "Simplify property management and client relationships",
    benefits: [
      "Lead capture and nurturing",
      "Property listing syndication",
      "Showing scheduling",
      "Document management"
    ],
    color: "from-amber-500/10 to-yellow-500/10"
  }
];

const useCases = [
  {
    icon: TrendingUp,
    title: "Lead Generation",
    description: "Capture leads from multiple sources, score them automatically, and route to the right team members.",
    stats: "2.5x faster lead response time"
  },
  {
    icon: Smartphone,
    title: "Customer Onboarding",
    description: "Create seamless onboarding experiences with automated welcome emails, account setup, and training materials.",
    stats: "40% reduction in onboarding time"
  },
  {
    icon: CheckCircle2,
    title: "Task Management",
    description: "Automatically create, assign, and track tasks across your team based on triggers and events.",
    stats: "60% fewer manual tasks"
  }
];

export function SolutionsPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_35%_at_50%_45%,rgba(99,102,241,0.03),transparent)]" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-20 sm:py-28 lg:py-36">
            <div className="mx-auto max-w-3xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="outline" className="mb-4">
                  Solutions
                </Badge>
                <h1 className="mb-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
                  Automation for every industry
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Whether you're in e-commerce, healthcare, education, or any other industry, Flowbit helps you work smarter.
                </p>
              </motion.div>

              <motion.div
                className="mt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <MagneticButton size="lg">
                  Explore Your Industry
                </MagneticButton>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="mb-4 text-3xl sm:text-4xl">
              Built for your industry
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover how Flowbit transforms workflows across different sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <motion.div
                  key={industry.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <SpotlightCard className="h-full p-8 rounded-2xl border border-border bg-card">
                    <div className={`mb-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-br ${industry.color} p-3`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mb-3">{industry.name}</h3>
                    <p className="text-muted-foreground mb-6">
                      {industry.description}
                    </p>
                    <ul className="space-y-2">
                      {industry.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Use Cases */}
      <section className="border-t border-border/40 py-20 sm:py-28 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="mb-4 text-3xl sm:text-4xl">
              Popular use cases
            </h2>
            <p className="text-lg text-muted-foreground">
              See how teams are using Flowbit to solve common challenges.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-2xl border border-border bg-card p-8"
                >
                  <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3">{useCase.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {useCase.description}
                  </p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm text-primary">
                      {useCase.stats}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="border-t border-border/40">
        <Testimonials />
      </section>

      {/* Integration Showcase */}
      <section className="border-t border-border/40 py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="outline" className="mb-4">
                  Integrations
                </Badge>
                <h2 className="mb-4 text-3xl sm:text-4xl">
                  Connect your entire tech stack
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Flowbit integrates with 1,000+ apps and services, making it easy to build workflows that span your entire business.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    "Pre-built integrations for popular apps",
                    "Custom API connections",
                    "Real-time data synchronization",
                    "Webhook support for instant triggers"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
                <MagneticButton>
                  Browse Integrations
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative"
              >
                <div className="rounded-2xl border border-border bg-card p-8">
                  <div className="grid grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                      <div 
                        key={i}
                        className="aspect-square rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center border border-border"
                      >
                        <div className="w-8 h-8 rounded bg-primary/20" />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
