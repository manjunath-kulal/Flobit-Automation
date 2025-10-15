import { motion } from "motion/react";
import { Badge } from "../components/ui/badge";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { CTA } from "../components/CTA";
import { MessageCircle } from "lucide-react";
import { MagneticButton } from "../components/MagneticButton";

const faqCategories = [
  {
    category: "Getting Started",
    questions: [
      {
        question: "How do I get started with Flowbit?",
        answer: "Getting started is easy! Sign up for a free account, connect your apps, and start building workflows using our visual builder. We also offer guided tutorials and templates to help you get up and running quickly."
      },
      {
        question: "Do I need coding experience to use Flowbit?",
        answer: "No coding experience is required! Our visual workflow builder makes it easy for anyone to create automations. However, if you're a developer, you can also write custom code and use our API for advanced use cases."
      },
      {
        question: "Can I import my existing workflows from other platforms?",
        answer: "Yes! We support importing workflows from popular platforms like Zapier and Make. Our migration team can also help you transition your workflows if you're on an Enterprise plan."
      },
      {
        question: "Is there a free trial?",
        answer: "Yes! We offer a 14-day free trial for our Professional and Enterprise plans. No credit card is required to start your trial. The Starter plan is always free."
      }
    ]
  },
  {
    category: "Pricing & Billing",
    questions: [
      {
        question: "What payment methods do you accept?",
        answer: "We accept all major credit cards (Visa, Mastercard, American Express, Discover) and PayPal. Enterprise customers can also pay via invoice."
      },
      {
        question: "Can I change my plan at any time?",
        answer: "Yes! You can upgrade or downgrade your plan at any time. If you upgrade, you'll be charged a prorated amount. If you downgrade, the change will take effect at the start of your next billing cycle."
      },
      {
        question: "What happens if I exceed my workflow run limit?",
        answer: "We'll send you email notifications when you're approaching your limit. You can upgrade your plan or purchase additional workflow runs. We won't automatically charge you - you stay in control."
      },
      {
        question: "Do you offer discounts for nonprofits or educational institutions?",
        answer: "Yes! We offer special pricing for nonprofits and educational institutions. Contact our sales team to learn more about our discount programs."
      },
      {
        question: "What is your refund policy?",
        answer: "We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied with Flowbit, contact us within 30 days of your purchase for a full refund."
      }
    ]
  },
  {
    category: "Features & Functionality",
    questions: [
      {
        question: "How many integrations does Flowbit support?",
        answer: "Flowbit supports over 1,000 integrations with popular apps and services. We're constantly adding new integrations based on customer requests. If we don't support an app you need, you can use our custom API integration feature."
      },
      {
        question: "Can I schedule workflows to run at specific times?",
        answer: "Yes! You can schedule workflows to run on a specific schedule (hourly, daily, weekly, etc.) or trigger them based on events in your connected apps."
      },
      {
        question: "Does Flowbit support team collaboration?",
        answer: "Absolutely! You can invite team members, share workflows, set permissions, and collaborate in real-time. Professional and Enterprise plans include unlimited team members."
      },
      {
        question: "How does the AI automation work?",
        answer: "Our AI features include smart task routing, predictive workflow optimization, and natural language automation setup. The AI learns from your workflow patterns to suggest improvements and automate complex decision-making."
      },
      {
        question: "Can I create custom integrations?",
        answer: "Yes! Professional and Enterprise plans include access to our custom API integration builder. You can connect any API-enabled service to Flowbit."
      }
    ]
  },
  {
    category: "Security & Privacy",
    questions: [
      {
        question: "Is my data secure?",
        answer: "Yes! We take security very seriously. All data is encrypted in transit and at rest. We're SOC 2 Type II certified and comply with GDPR, CCPA, and other privacy regulations."
      },
      {
        question: "Where is my data stored?",
        answer: "Data is stored in secure data centers across multiple regions. Enterprise customers can choose their preferred data region for compliance purposes."
      },
      {
        question: "Do you have access to my data?",
        answer: "We only access your data when necessary for support purposes and only with your explicit permission. We never use your data for any other purpose."
      },
      {
        question: "Can I export my data?",
        answer: "Yes! You can export all your workflows, run history, and analytics data at any time. We support multiple export formats including JSON, CSV, and PDF."
      },
      {
        question: "What happens to my data if I cancel my account?",
        answer: "You can export all your data before canceling. We retain your data for 30 days after cancellation, then permanently delete it from our systems."
      }
    ]
  },
  {
    category: "Support & Resources",
    questions: [
      {
        question: "What support options are available?",
        answer: "We offer email support for all plans, priority support for Professional plans, and dedicated support for Enterprise customers. We also have extensive documentation, video tutorials, and an active community forum."
      },
      {
        question: "What is your average response time?",
        answer: "Free plans receive responses within 48 hours. Professional plans get responses within 24 hours. Enterprise customers receive priority support with responses typically within 4 hours."
      },
      {
        question: "Do you offer onboarding assistance?",
        answer: "Yes! Enterprise customers get dedicated onboarding and a customer success manager. Professional plan customers can access our self-service onboarding guides and video tutorials."
      },
      {
        question: "Can I request new features?",
        answer: "Absolutely! We love hearing from our customers. You can submit feature requests through our feedback portal, and we regularly review and prioritize customer suggestions."
      }
    ]
  }
];

export function FAQPage() {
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
                  FAQ
                </Badge>
                <h1 className="mb-6 text-4xl tracking-tight sm:text-5xl md:text-6xl">
                  Frequently Asked Questions
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
                  Find answers to common questions about Flowbit. Can't find what you're looking for? Contact our support team.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-16">
            {faqCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              >
                <h2 className="mb-6 text-2xl sm:text-3xl">{category.category}</h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {category.questions.map((faq, index) => (
                    <AccordionItem 
                      key={index} 
                      value={`${categoryIndex}-${index}`}
                      className="rounded-lg border border-border bg-card px-6"
                    >
                      <AccordionTrigger className="hover:no-underline py-5">
                        <span className="text-left">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Support Section */}
      <section className="border-t border-border/40 py-20 sm:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="rounded-2xl border border-border bg-card p-8 sm:p-12">
              <div className="mb-6 inline-flex items-center justify-center rounded-full bg-primary/10 p-4">
                <MessageCircle className="h-8 w-8 text-primary" />
              </div>
              <h2 className="mb-4 text-2xl sm:text-3xl">
                Still have questions?
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Our support team is here to help. Get in touch and we'll get back to you as soon as possible.
              </p>
              <MagneticButton size="lg">
                Contact Support
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <CTA />
    </div>
  );
}
