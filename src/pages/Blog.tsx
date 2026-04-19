import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';

export function Blog() {
  const articles = [
    {
      category: "AI Technology",
      title: "Transitioning from Legacy Search to Vector Embeddings",
      problem: "Traditional keyword search often fails to interpret user intent, leading to poor data discovery in enterprise systems.",
      explanation: "Vector embeddings represent text as dense mathematical coordinates. When integrated with an LLM, a system can understand semantic meaning rather than just matching raw strings.",
      solution: "Implementing a Retrieval-Augmented Generation (RAG) architecture using standard databases upgraded with vector extensions (like pgvector).",
      outcome: "A search system that understands context, handles typos gracefully, and surfaces deeply buried internal knowledge immediately."
    },
    {
      category: "Data Engineering",
      title: "Building Resilient Data Pipelines Over Fragile APIs",
      problem: "Businesses often rely heavily on APIs that frequently rate-limit, timeout, or return malformed JSON data, breaking downstream analytics.",
      explanation: "Directly syncing external APIs into BI tools creates tightly coupled fragility. Any API change brings down the reporting layer.",
      solution: "Creating an intermediate 'data lake' layer using serverless functions that fetch, clean, and validate data before writing it to a structured warehouse.",
      outcome: "Robust, historical data storage that never breaks dashboards, completely decoupling the analytics layer from external API instability."
    },
    {
      category: "Automation",
      title: "Replacing Manual Invoice Processing with OCR Workflows",
      problem: "Accounting teams spending hundreds of hours manually keying data from PDF invoices into the company ERP system.",
      explanation: "Optical Character Recognition (OCR), when combined with modern AI models, can accurately extract structured fields (amounts, dates, items) from unstructured documents with high confidence.",
      solution: "Deploying a unified inbox automation tool that watches for PDF attachments, strictly extracts the necessary data via AI models, and pushes directly to the ERP via API.",
      outcome: "Immediate reduction in manual keying errors and processing times dropping from hours per batch to continuous real-time processing."
    },
    {
      category: "Software Systems",
      title: "The Business Case for Headless Architectures",
      problem: "Monolithic SaaS architectures become too rigid, making UI updates slow and omnichannel distribution nearly impossible.",
      explanation: "A headless system fully decouples the backend logic and database from the frontend presentation layer through a cleanly defined API boundary.",
      solution: "Migrating core business logic into manageable microservices and using modern framework stacks like React for lightweight, fast consumer interfaces.",
      outcome: "Performance increases drastically, development cycles shrink, and content/data can be routed to web, mobile, and IoT devices simultaneously without rewriting backend logic."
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
            Insights & Knowledge Base
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto"
          >
            Technical deep dives and strategic thinking for the modern digital enterprise.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {articles.map((article, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4">
                  <span className="text-sm font-bold text-brand-purple uppercase tracking-wider">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-6 hover:text-brand-blue cursor-pointer transition-colors text-slate-900 dark:text-white">
                  {article.title}
                </h3>
                
                <div className="space-y-4 text-slate-600 dark:text-slate-400 text-sm">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-1">The Problem</h4>
                    <p>{article.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-1">Explanation</h4>
                    <p>{article.explanation}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-1">The Solution</h4>
                    <p>{article.solution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-200 mb-1">The Outcome</h4>
                    <p className="text-brand-blue">{article.outcome}</p>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                  <Button variant="ghost" to="/contact" className="pl-0 text-brand-blue hover:text-brand-purple hover:bg-transparent -ml-2">
                    Speak with an Expert about this topic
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
