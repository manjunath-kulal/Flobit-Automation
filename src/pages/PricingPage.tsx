import { Check, X, Sparkles } from "lucide-react";
import { Button } from "../components/ui/button";
import { motion } from "motion/react";
import { MagneticButton } from "../components/MagneticButton";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { useState } from "react";
import { CTA } from "../components/CTA";

const pricingPlans = [
  {
    name: "Starter",
    description: "Perfect for individuals and small teams getting started",
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      { name: "Up to 100 workflow runs/month", included: true },
      { name: "5 active workflows", included: true },
      { name: "Basic integrations", included: true },
      { name: "Community support", included: true },
      { name: "AI automation", included: false },
      { name: "Advanced analytics", included: false },
      { name: "Priority support", included: false },
      { name: "Custom integrations", included: false },
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing teams that need more power",
    monthlyPrice: 49,
    yearlyPrice: 470,
    features: [
      { name: "Up to 5,000 workflow runs/month", included: true },
      { name: "Unlimited workflows", included: true },
      { name: "All integrations", included: true },
      { name: "AI automation", included: true },
      { name: "Advanced analytics", included: true },
      { name: "Email support", included: true },
      { name: "Priority support", included: false },
      { name: "Custom integrations", included: false },
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For organizations with advanced needs",
    monthlyPrice: 199,
    yearlyPrice: 1910,
    features: [
      { name: "Unlimited workflow runs", included: true },
      { name: "Unlimited workflows", included: true },
      { name: "All integrations", included: true },
      { name: "AI automation", included: true },
      { name: "Advanced analytics", included: true },
      { name: "Priority support", included: true },
      { name: "Custom integrations", included: true },
      { name: "Dedicated account manager", included: true },
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

const faqs = [
  {
    question: "Can I change plans later?",
    answer: "Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "What happens if I exceed my workflow limit?",
    answer: "We'll notify you when you're approaching your limit. You can upgrade your plan or purchase additional runs as needed.",
  },
  {
    question: "Do you offer refunds?",
    answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied, contact us for a full refund.",
  },
  {
    question: "Is there a free trial?",
    answer: "Yes! Professional and Enterprise plans come with a 14-day free trial. No credit card required to start.",
  },
];

export function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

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
                  Pricing
                </Badge>
                <h1 className="mb-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
                  Simple, transparent pricing
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Choose the plan that's right for you. All plans include a 14-day free trial.
                </p>
              </motion.div>

              {/* Billing toggle */}
              <motion.div
                className="mt-8 flex items-center justify-center gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className={`text-sm ${!isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Monthly
                </span>
                <Switch
                  checked={isYearly}
                  onCheckedChange={setIsYearly}
                />
                <span className={`text-sm ${isYearly ? 'text-foreground' : 'text-muted-foreground'}`}>
                  Yearly
                </span>
                <Badge variant="secondary" className="ml-2">
                  Save 20%
                </Badge>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-0 right-0 flex justify-center">
                    <Badge className="bg-primary text-primary-foreground">
                      <Sparkles className="h-3 w-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <div className={`h-full rounded-2xl border bg-card p-8 ${
                  plan.popular 
                    ? 'border-primary shadow-lg shadow-primary/10 scale-105' 
                    : 'border-border'
                }`}>
                  <div className="mb-6">
                    <h3 className="mb-2">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl">
                        ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                      </span>
                      <span className="text-muted-foreground">
                        /{isYearly ? 'year' : 'month'}
                      </span>
                    </div>
                    {isYearly && plan.yearlyPrice > 0 && (
                      <p className="text-sm text-muted-foreground mt-1">
                        ${Math.round(plan.yearlyPrice / 12)}/month billed annually
                      </p>
                    )}
                  </div>

                  <MagneticButton 
                    className="w-full mb-6"
                    variant={plan.popular ? "default" : "outline"}
                  >
                    {plan.cta}
                  </MagneticButton>

                  <div className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-muted-foreground/50 shrink-0 mt-0.5" />
                        )}
                        <span className={`text-sm ${
                          feature.included ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border/40 py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="mb-4 text-3xl sm:text-4xl">
                Frequently asked questions
              </h2>
              <p className="text-lg text-muted-foreground">
                Have a different question? Contact our support team.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="rounded-lg border border-border bg-card p-6"
                >
                  <h3 className="mb-2 text-lg">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
