import { motion } from 'motion/react';
import { ArrowRight, BrainCircuit, Database, Code2, Cpu } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Home() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-[#0a0f1c] -z-20"></div>
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-brand-blue/5 dark:from-brand-blue/10 to-transparent -z-10"></div>
        
        {/* Glow effect */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-blue/20 dark:bg-brand-blue/20 blur-[120px] rounded-full opacity-50 -z-10 mix-blend-multiply dark:mix-blend-screen pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse"></span>
              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">Global Digital Technology Provider</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              AI-Powered Digital Solutions for <span className="text-gradient">Businesses</span> and <span className="text-gradient">Individuals</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              We deliver AI systems, data processing solutions, and custom digital services designed to help organizations and individuals build, automate, and scale digital operations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" to="/contact" className="w-full sm:w-auto">
                Book a Consultation
              </Button>
              <Button variant="secondary" size="lg" to="/contact" className="w-full sm:w-auto">
                Leave a Request
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition / Services Preview */}
      <section className="py-24 bg-white dark:bg-slate-900 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Deliver</h2>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Production-grade digital engineering tailored to modern demands.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              {
                icon: <BrainCircuit className="w-8 h-8 text-brand-purple" />,
                title: "AI Development",
                desc: "Custom AI models, agents, and intelligent systems."
              },
              {
                icon: <Database className="w-8 h-8 text-brand-blue" />,
                title: "Data Processing",
                desc: "Data cleaning, transformation, and analytics pipelines."
              },
              {
                icon: <Code2 className="w-8 h-8 text-emerald-500" />,
                title: "Software Development",
                desc: "Web apps, SaaS platforms, and internal business tools."
              },
              {
                icon: <Cpu className="w-8 h-8 text-amber-500" />,
                title: "Automation",
                desc: "Workflow automation and robust system integration."
              }
            ].map((service, i) => (
              <motion.div key={i} variants={itemVariant} className="bg-slate-50 dark:bg-slate-800/50 p-8 rounded-3xl border border-slate-200 dark:border-slate-700 card-hover flex flex-col h-full">
                <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 flex items-center justify-center shadow-sm mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 flex-1">
                  {service.desc}
                </p>
                <Button variant="ghost" to="/contact" className="w-full mt-auto justify-start px-0 hover:bg-transparent hover:text-brand-blue">
                  Discuss with Expert <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trust & Process Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="trust-banner">
             <div className="text-[14px] text-[#94a3b8] flex gap-2 items-center">
               <b className="text-white">Reliable Digital Engineering Partner</b>
               <span>&nbsp;|&nbsp;</span>
               <span className="hidden sm:inline">Focusing on scalable, production-ready systems for long-term stability.</span>
             </div>
             <div>
               <Button to="/contact">Book Now</Button>
             </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-12">
            
            {/* Trust Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-lg"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Engineered for Scale
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                Whether you are an individual needing a custom solution or an enterprise scaling operations, we deliver excellence.
              </p>
              <ul className="space-y-4">
                {['Enterprise-grade architecture', 'Data security & privacy focus', 'Scalable AI & cloud systems', 'Dedicated technical consultation'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-brand-blue/10 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-brand-blue"></div>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* How it Works Process */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl"
            >
              <h3 className="text-2xl font-bold mb-8">How It Works</h3>
              <div className="flex flex-col gap-6 font-display text-[12px] uppercase tracking-[1px] text-white/30">
                {[
                  { title: "Submit Requirement" },
                  { title: "Technical Review" },
                  { title: "Solution Design" },
                  { title: "Delivery / Implementation" }
                ].map((step, i) => (
                  <div key={i} className="flex items-center">
                    <span className="text-brand-purple mr-3 font-bold">0{i + 1}</span> 
                    <span className="text-white/80">{step.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* Final CTA is handled globally in Footer component but we can add a bridge section here if needed */}
      <section className="py-12 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Let's Build Your Solution</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" to="/contact" className="w-full sm:w-auto">
                Book a Consultation
              </Button>
              <Button variant="secondary" size="lg" to="/contact" className="w-full sm:w-auto">
                Leave a Request
              </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
