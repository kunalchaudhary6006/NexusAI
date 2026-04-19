import { Link } from 'react-router-dom';
import { BrainCircuit, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Pre-footer CTA */}
        <div className="rounded-3xl bg-gradient-to-br from-brand-blue/20 to-brand-purple/20 border border-brand-blue/20 p-8 sm:p-12 mb-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-slate-300 mb-8 text-lg">
              Let's build scalable, production-grade solutions for your unique challenges.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" to="/contact" className="w-full sm:w-auto">
                Book a Consultation
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button variant="secondary" size="lg" to="/contact" className="w-full sm:w-auto bg-transparent text-white border-slate-600 hover:bg-slate-800 dark:bg-transparent dark:hover:bg-slate-800">
                Leave a Request
              </Button>
            </div>
          </div>
        </div>

        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6 text-white group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center">
                <BrainCircuit className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Nexus<span className="text-brand-blue">AI</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A global AI and digital technology services company delivering scalable, production-grade AI systems, software solutions, and data-driven digital services.
            </p>
          </div>

          {/* Links Cols */}
          <div>
            <h4 className="text-white font-semibold mb-6">Company</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-brand-blue transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-brand-blue transition-colors">Contact</Link></li>
              <li><Link to="/case-studies" className="hover:text-brand-blue transition-colors">Case Studies</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/services#ai" className="hover:text-brand-blue transition-colors">AI Development</Link></li>
              <li><Link to="/services#data" className="hover:text-brand-blue transition-colors">Data Processing</Link></li>
              <li><Link to="/services#software" className="hover:text-brand-blue transition-colors">Software Solutions</Link></li>
              <li><Link to="/services#automation" className="hover:text-brand-blue transition-colors">Automation Services</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Resources & Legal</h4>
            <ul className="space-y-4 text-sm mb-6">
              <li><Link to="/blog" className="hover:text-brand-blue transition-colors">Blog / Insights</Link></li>
              <li><Link to="/industries" className="hover:text-brand-blue transition-colors">Industries</Link></li>
            </ul>
            <ul className="space-y-4 text-sm">
              <li><Link to="#" className="text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</Link></li>
              <li><Link to="#" className="text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} NexusAI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Enterprise-Grade</span>
            <span className="w-1 h-1 rounded-full bg-slate-700"></span>
            <span>Production-Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
