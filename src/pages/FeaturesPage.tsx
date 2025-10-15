import { 
  Zap, 
  Brain, 
  Shield, 
  BarChart3, 
  Puzzle, 
  Clock,
  Users,
  GitBranch,
  Bell,
  Workflow,
  Lock,
  RefreshCw
} from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "../components/ui/badge";
import { SpotlightCard } from "../components/SpotlightCard";
import { TiltCard } from "../components/TiltCard";
import { CTA } from "../components/CTA";

const mainFeatures = [
  {
    icon: Brain,
    title: "AI-Powered Automation",
    description: "Let AI handle complex decision-making and optimize your workflows automatically.",
    details: [
      "Smart task routing based on content analysis",
      "Predictive workflow optimization",
      "Natural language automation setup",
      "Machine learning-powered suggestions"
    ]
  },
  {
    icon: Puzzle,
    title: "1000+ Integrations",
    description: "Connect all your favorite tools and apps in one seamless platform.",
    details: [
      "Pre-built connectors for popular apps",
      "Custom API integration support",
      "Real-time data synchronization",
      "Webhook support"
    ]
  },
  {
    icon: BarChart3,
    title: "Advanced Analytics",
    description: "Get deep insights into your workflows with comprehensive analytics and reporting.",
    details: [
      "Real-time performance dashboards",
      "Custom report builder",
      "Workflow efficiency metrics",
      "Data export in multiple formats"
    ]
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level security to keep your data safe and compliant.",
    details: [
      "SOC 2 Type II certified",
      "End-to-end encryption",
      "GDPR & CCPA compliant",
      "Role-based access control"
    ]
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Execute workflows in milliseconds with our optimized infrastructure.",
    details: [
      "Sub-100ms execution times",
      "Global edge network",
      "Automatic scaling",
      "99.9% uptime SLA"
    ]
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Work together seamlessly with built-in collaboration features.",
    details: [
      "Real-time workflow editing",
      "Comment and discussion threads",
      "Version control",
      "Team permissions management"
    ]
  }
];

const additionalFeatures = [
  {
    icon: Clock,
    title: "Scheduled Workflows",
    description: "Run workflows on a schedule or trigger them based on specific events."
  },
  {
    icon: GitBranch,
    title: "Version Control",
    description: "Track changes, rollback to previous versions, and manage workflow versions."
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description: "Get notified about workflow status, errors, and important updates."
  },
  {
    icon: Workflow,
    title: "Visual Workflow Builder",
    description: "Design complex workflows with our intuitive drag-and-drop interface."
  },
  {
    icon: Lock,
    title: "Data Privacy",
    description: "Your data stays private. We never access or use your data without permission."
  },
  {
    icon: RefreshCw,
    title: "Automatic Retries",
    description: "Failed steps automatically retry with exponential backoff strategies."
  }
];

export function FeaturesPage() {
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
                  Features
                </Badge>
                <h1 className="mb-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
                  Everything you need to automate
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Powerful features that help you build, deploy, and manage workflows at scale.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {mainFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <TiltCard className="h-full p-8 rounded-2xl border border-border bg-card">
                    <div className="mb-4 inline-flex items-center justify-center rounded-lg bg-primary/10 p-3">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">
                      {feature.description}
                    </p>
                    <ul className="space-y-2">
                      {feature.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="inline-block w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="border-t border-border/40 py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="mb-4 text-3xl sm:text-4xl">
              And so much more
            </h2>
            <p className="text-lg text-muted-foreground">
              Additional features to supercharge your productivity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {additionalFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <SpotlightCard className="p-6 rounded-xl border border-border bg-card h-full">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex items-center justify-center rounded-lg bg-primary/10 p-2 shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="mb-2 text-lg">{feature.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="border-t border-border/40 py-20 sm:py-28 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-3xl sm:text-4xl">
                How we compare
              </h2>
              <p className="text-lg text-muted-foreground">
                See how Flowbit stacks up against the competition.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="border-b border-border bg-muted/50">
                    <tr>
                      <th className="px-6 py-4 text-left">Feature</th>
                      <th className="px-6 py-4 text-center">Flowbit</th>
                      <th className="px-6 py-4 text-center text-muted-foreground">Others</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-6 py-4">AI-powered automation</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">Limited</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">Number of integrations</td>
                      <td className="px-6 py-4 text-center">1000+</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">500+</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">Visual workflow builder</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">Execution speed</td>
                      <td className="px-6 py-4 text-center">&lt;100ms</td>
                      <td className="px-6 py-4 text-center text-muted-foreground">~500ms</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">Team collaboration</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">Basic</td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4">Custom API support</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center text-muted-foreground">Enterprise only</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
