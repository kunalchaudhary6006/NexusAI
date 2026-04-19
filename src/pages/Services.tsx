import { motion } from 'motion/react';
import { ArrowRight, BrainCircuit, Database, Code2, Cpu, BarChart3, CloudCog } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Services() {
  const services = [
    {
      id: 'ai',
      icon: <BrainCircuit className="w-10 h-10 text-brand-purple" />,
      title: "AI Systems Development",
      desc: "We design and deploy intelligent systems that understand data, automate reasoning, and enhance user experiences.",
      useCases: ["Custom Large Language Models (LLMs)", "Autonomous AI Agents", "Computer Vision Systems", "Natural Language Processing (NLP)", "Predictive AI Models"],
      value: "Reduce operational overhead and unlock new capabilities by integrating human-like reasoning into your software stack."
    },
    {
      id: 'data',
      icon: <Database className="w-10 h-10 text-brand-blue" />,
      title: "Data Processing & Analytics",
      desc: "Transform raw data into structured, actionable insights with robust data engineering pipelines.",
      useCases: ["Data Cleaning & Preprocessing", "Real-time Analytics Dashboards", "Big Data Architecture", "Machine Learning Data Prep", "Business Intelligence (BI)"],
      value: "Make accurate, data-driven decisions faster with clean, reliable, and accessible information."
    },
    {
      id: 'software',
      icon: <Code2 className="w-10 h-10 text-emerald-500" />,
      title: "Software Engineering",
      desc: "Full-cycle custom software development built for scale, security, and performance.",
      useCases: ["Enterprise Web Applications", "B2B / B2C SaaS Platforms", "Internal Operations Tools", "API Development & Management", "Cloud-Native Architectures"],
      value: "Gain a competitive edge with modern software foundations that scale gracefully as your user base grows."
    },
    {
      id: 'automation',
      icon: <Cpu className="w-10 h-10 text-amber-500" />,
      title: "Automation Solutions",
      desc: "Eliminate repetitive tasks and connect disjointed systems to form cohesive workflows.",
      useCases: ["Business Process Automation (BPA)", "Third-party API Integrations", "Robotic Process Automation (RPA)", "Automated Reporting", "Workflow Orchestration"],
      value: "Free up your human capital to focus on strategic initiatives rather than manual data entry and system maintenance."
    }
  ];

  return (
    <div className="flex flex-col w-full pb-20">
      
      {/* Header */}
      <section className="pt-24 pb-16 bg-slate-50 dark:bg-[#0a0f1c] border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            AI & Digital Services
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-3xl mx-auto text-[var(--text-muted)]"
          >
            Comprehensive technical capabilities to design, build, and deploy production-ready digital architectures for your specific needs.
          </motion.p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                className="scroll-mt-32"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                  
                  {/* Service Info */}
                  <div className="lg:col-span-5">
                    <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm mb-8">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold mb-6">{service.title}</h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                      {service.desc}
                    </p>
                    <div className="p-6 rounded-2xl bg-brand-blue/5 border border-brand-blue/10 dark:border-brand-blue/20 mb-8">
                      <h4 className="text-sm font-bold text-brand-blue uppercase tracking-wider mb-3">Business Value</h4>
                      <p className="text-slate-700 dark:text-slate-300">
                        {service.value}
                      </p>
                    </div>
                    <Button size="lg" to="/contact">
                      Book Consultation
                    </Button>
                  </div>

                  {/* Use Cases grid */}
                  <div className="lg:col-span-7 pb-4">
                    <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                       <BarChart3 className="w-5 h-5 text-slate-400" />
                       Key Capabilities & Use Cases
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.useCases.map((useCase, i) => (
                        <div key={i} className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-3">
                          <CloudCog className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                          <span className="font-medium text-slate-800 dark:text-slate-200">{useCase}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
