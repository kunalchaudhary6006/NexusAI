import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MessageSquare, Briefcase } from 'lucide-react';
import { Button } from '../components/ui/Button';

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app this would call an API
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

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
            Contact Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Tell us about your project and we will respond within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Contact Info (Left Col) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-5 space-y-10"
            >
              <div>
                <h3 className="text-2xl font-bold mb-6">Let's discuss how we can help.</h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Whether you are looking to build a complex global AI system from scratch, or simply need custom digital automation for your workflows, our engineering team is ready.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">Consultations</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">experts@nexusai.example.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">Enterprise Enquiries</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">enterprise-sales@nexusai.example.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5 text-brand-purple" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-slate-100">Response Time</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Usually within 24 hours.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form (Right Col) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="md:col-span-7"
            >
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 lg:p-10 border border-slate-200 dark:border-slate-800 shadow-xl">
                
                {isSubmitted ? (
                  <div className="py-16 text-center">
                    <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-500 flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Request Received</h3>
                    <p className="text-slate-600 dark:text-slate-400">Thank you. An expert will reach out to you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Full Name</label>
                        <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 border focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all dark:text-white" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Email Address</label>
                        <input required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 border focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all dark:text-white" />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Company (Optional)</label>
                      <input type="text" placeholder="Your Company Name" className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 border focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all dark:text-white" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Service Type</label>
                      <select required className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 border focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all dark:text-white">
                        <option value="">Select an option</option>
                        <option value="b2b">B2B (Business Client)</option>
                        <option value="c2b">C2B (Individual Client)</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-200">Project Description</label>
                      <textarea required rows={5} placeholder="Tell us about the project, timelines, and technical requirements..." className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 border focus:border-brand-blue focus:ring-1 focus:ring-brand-blue outline-none transition-all resize-none dark:text-white"></textarea>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Send Request
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

    </div>
  );
}
