import { motion } from 'motion/react';
import { ShoppingCart, LayoutDashboard, Rocket, Building2, MonitorSmartphone } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Industries() {
  const industries = [
    {
      title: "E-Commerce",
      icon: <ShoppingCart className="w-8 h-8 text-brand-purple" />,
      problem: "Managing high volumes of product data, disjointed inventory systems, and generic user experiences.",
      solution: "AI recommendation engines, dynamic pricing algorithms, and automated inventory sync systems.",
      outcome: "Increased average order value, zero inventory discrepancies, and significantly personalized shopping journeys."
    },
    {
      title: "SaaS Companies",
      icon: <LayoutDashboard className="w-8 h-8 text-brand-blue" />,
      problem: "Complex user onboarding, high churn rates, and engineering bottlenecks scaling the core product.",
      solution: "Embeddable AI copilots within workflows, scalable microservices architectures, and usage analytics dashboards.",
      outcome: "Reduced time-to-value for new users, increased retention, and a highly scalable software foundation."
    },
    {
      title: "Startups",
      icon: <Rocket className="w-8 h-8 text-amber-500" />,
      problem: "Limited technical resources to build MVPs, iterate quickly, and secure initial data architectures.",
      solution: "Rapid technical prototyping using robust tech stacks, scalable cloud setups, and initial data pipelining.",
      outcome: "Faster time-to-market, enterprise-ready foundations from day one, and reduced initial engineering costs."
    },
    {
      title: "Enterprises",
      icon: <Building2 className="w-8 h-8 text-emerald-500" />,
      problem: "Siloed legacy data, inefficient manual reporting, and slow adoption of modern machine learning tools.",
      solution: "Comprehensive data warehousing, business intelligence integrations, and secure enterprise AI deployments.",
      outcome: "Unified single source of truth for organizational data and radically accelerated decision-making cycles."
    },
    {
      title: "Digital Agencies",
      icon: <MonitorSmartphone className="w-8 h-8 text-indigo-400" />,
      problem: "Inability to offer deep technical solutions like custom software or complex integrations to their clients.",
      solution: "White-label technical engineering, custom web app development, and third-party API automation.",
      outcome: "Expanded service offerings, technical reliability for clients, and completely new revenue streams."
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
            Industries We Work With
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto"
          >
            Delivering tailored technical advantages across specific sectors to ensure domain-relevant outcomes.
          </motion.p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {industries.map((industry, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row"
              >
                <div className="md:w-1/3 bg-slate-50 dark:bg-[#0f172a] p-8 lg:p-10 flex flex-col justify-center border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-800">
                  <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                    {industry.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{industry.title}</h3>
                </div>
                
                <div className="md:w-2/3 p-8 lg:p-10 space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-2">The Problem</h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{industry.problem}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-bold text-brand-blue uppercase tracking-wider mb-2">Our Solution</h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{industry.solution}</p>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
                    <h4 className="text-sm font-bold text-emerald-500 uppercase tracking-wider mb-2">The Outcome</h4>
                    <p className="text-slate-900 font-medium dark:text-white leading-relaxed">{industry.outcome}</p>
                  </div>
                  
                  <div className="pt-4">
                     <Button variant="secondary" to="/contact">Leave a Request</Button>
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
