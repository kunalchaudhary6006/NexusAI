import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function CaseStudies() {
  const caseStudies = [
    {
      name: "Global E-Com Inventory Optimization System",
      clientType: "Business",
      industry: "Retail & Supply Chain",
      problem: "Lack of automation causing disjointed inventory updates across 4 international storefronts, resulting in a 12% oversell rate and manual data entry bottlenecks.",
      solution: "A centralized, scalable AI-driven data integration system connecting ERPs to storefronts. Implemented predictive demand forecasting using machine learning.",
      results: [
        "Reduced manual data entry work by 95%",
        "Oversell rate dropped from 12% to 0.1%",
        "Faster workflows with real-time sync across platforms"
      ]
    },
    {
      name: "SaaS Knowledge Base AI Copilot",
      clientType: "Business",
      industry: "B2B Software",
      problem: "Customer support tickets increased exponentially with user growth. Support agents spent 60% of their time finding answers in complex internal documentation.",
      solution: "Semantic search engine using vector embeddings and an LLM-powered RAG (Retrieval-Augmented Generation) pipeline integrated into their support dashboard.",
      results: [
        "Average ticket resolution time decreased by 70%",
        "Improved self-service deflection by 45%",
        "Allowed support team to scale without hiring linearly"
      ]
    },
    {
      name: "Custom Financial Automation Dashboard",
      clientType: "Individual Client",
      industry: "Finance",
      problem: "Individual portfolio manager spending 15 hours a week compiling data from 7 disparate financial APIs into static spreadsheets.",
      solution: "A secure, customized React web dashboard with a serverless backend that automatically ingests, normalizes, and visualizes data daily.",
      results: [
        "Eliminated entirely the manual 15-hour reporting workload",
        "Provided real-time analytics access on mobile devices",
        "Significantly improved data accuracy over manual entry"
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
            Project Case Studies
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl max-w-3xl mx-auto text-[var(--text-muted)]"
          >
            Real-world examples of how our digital solutions drive efficiency, scale, and performance.
          </motion.p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-12 border border-slate-200 dark:border-slate-800 shadow-md"
              >
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                    {study.clientType}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-semibold uppercase tracking-wider">
                    {study.industry}
                  </span>
                </div>
                
                <h3 className="text-3xl font-display font-bold mb-8">{study.name}</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                  <div className="p-6 rounded-2xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                    <h4 className="text-sm font-bold text-red-600 dark:text-red-400 uppercase tracking-wider mb-3">The Problem</h4>
                    <p className="text-slate-700 dark:text-slate-300">{study.problem}</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-brand-blue/5 border border-brand-blue/10 dark:border-brand-blue/20">
                    <h4 className="text-sm font-bold text-brand-blue uppercase tracking-wider mb-3">The Solution</h4>
                    <p className="text-slate-700 dark:text-slate-300">{study.solution}</p>
                  </div>
                </div>

                <div className="mb-10">
                  <h4 className="text-lg font-bold mb-4">Key Results</h4>
                  <ul className="space-y-3">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-[-2px]" />
                        <span className="text-slate-800 dark:text-slate-200 font-medium">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <Button to="/contact">
                    Book Similar Consultation
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
