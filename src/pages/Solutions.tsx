import { motion } from 'motion/react';
import { Network, SearchCode, Repeat, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Solutions() {
  const solutions = [
    {
      icon: <Repeat className="w-8 h-8 text-indigo-500" />,
      title: "Business Automation Systems",
      desc: "End-to-end automation of daily business operations.",
      features: [
        "Customer onboarding workflows",
        "Automated invoicing and billing",
        "Cross-platform data synchronization",
        "HR and administrative task automation"
      ]
    },
    {
      icon: <SearchCode className="w-8 h-8 text-brand-blue" />,
      title: "Data-Driven Decision Systems",
      desc: "Turn your company's data into actionable executive insights.",
      features: [
        "Real-time executive dashboards",
        "Predictive inventory forecasting",
        "Customer behavior analytics",
        "Automated risk assessment models"
      ]
    },
    {
      icon: <Network className="w-8 h-8 text-brand-purple" />,
      title: "AI-Powered Workflows",
      desc: "Injecting artificial intelligence directly into the loop of your everyday processes.",
      features: [
        "Automated customer support agents",
        "Intelligent document processing (OCR & NLP)",
        "Semantic search knowledge bases",
        "AI-assisted code generation or code review"
      ]
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
      title: "Comprehensive Digital Transformation",
      desc: "Moving legacy systems to modern, highly scalable, and secure cloud environments.",
      features: [
        "Legacy codebase modernization",
        "Cloud-native infrastructure migration",
        "Security and compliance auditing",
        "CI/CD pipeline implementation"
      ]
    }
  ];

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* Header */}
      <section className="pt-24 pb-16 border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Industry-Focused Digital Solutions
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-3xl mx-auto text-[var(--text-muted)]"
          >
            Targeted approaches addressing the most complex challenges in modern digital environments.
          </motion.p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((solution, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card card-hover"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 border border-white/5 shadow-sm">
                  {solution.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{solution.title}</h3>
                <p className="mb-8 h-12 text-[var(--text-muted)]">
                  {solution.desc}
                </p>
                <div className="space-y-3 mb-10 pt-6 border-t border-[var(--border)]">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--text-main)]">Key Deployments</h4>
                  <ul className="space-y-2">
                    {solution.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-muted)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0 mt-1.5"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-auto">
                  <Button to="/contact" className="w-full">Book a Consultation</Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
