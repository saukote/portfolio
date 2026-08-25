import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer id="main-footer" className="bg-slate-100 dark:bg-[#070707] border-t border-slate-200 dark:border-[#1C1C1C] py-12 text-slate-600 dark:text-[#A3A3A3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-slate-200 dark:border-[#1A1A1A]">
          {/* Brand & Identity */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#2B2B2B] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] font-mono font-extrabold text-xs shadow-sm">
                SK
              </div>
              <span className="text-lg font-extrabold text-slate-950 dark:text-white tracking-tight">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <div className="text-xs font-mono font-bold text-[#EA580C] dark:text-[#FF6B00]">
              {PERSONAL_INFO.title}
            </div>
            <div className="text-xs text-slate-500 dark:text-[#737373] font-mono mt-1">
              Angular • Java • Spring Boot • REST APIs
            </div>
          </div>

          {/* Social Links & Back to top */}
          <div className="flex items-center gap-4">
            <a
              id="footer-github-link"
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-[#141414] hover:bg-slate-50 dark:hover:bg-[#202020] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors shadow-sm"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="footer-linkedin-link"
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white dark:bg-[#141414] hover:bg-slate-50 dark:hover:bg-[#202020] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors shadow-sm"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              id="footer-email-link"
              href={`mailto:${PERSONAL_INFO.email}`}
              className="p-2.5 rounded-xl bg-white dark:bg-[#141414] hover:bg-slate-50 dark:hover:bg-[#202020] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors shadow-sm"
              aria-label="Email Saurav"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              id="footer-back-to-top-btn"
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-white dark:bg-[#171717] hover:bg-slate-50 dark:hover:bg-[#262626] border border-slate-200 dark:border-[#333333] hover:border-[#FF6B00] text-slate-900 dark:text-white hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors flex items-center gap-1.5 text-xs font-mono shadow-sm"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline font-semibold">Top</span>
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#737373] text-center sm:text-left font-mono">
          <div>
            © 2026 Saurav Ambadas Kote. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with precision • Clean White & High Contrast Theme</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
