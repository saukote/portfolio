import { CheckCircle, MapPin, Mail, Phone, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface AboutProps {
  onOpenResume: () => void;
}

export function About({ onOpenResume }: AboutProps) {
  const highlights = [
    'Angular Component Architecture & SPA Development',
    'RESTful CRUD API Integration & Response Handling',
    'Reactive Form Engineering with Complex Validations',
    'Enterprise Admin Dashboard & Vendor Portal Systems',
    'Basic Java & Spring Boot REST API Development',
    'Postman API Testing & Payload Verification',
  ];

  return (
    <section id="about" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-slate-50/70 dark:bg-[#0B0B0B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Orange Label */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            01 / About
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Developer Card & Key Snapshot */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B00]/10 dark:bg-[#FF6B00]/5 rounded-full blur-2xl pointer-events-none"></div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-[#202020] border border-slate-300 dark:border-[#333333] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] font-mono font-extrabold text-xl shadow-sm">
                  SK
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">Saurav Ambadas Kote</h3>
                  <p className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] font-semibold">Software Developer</p>
                </div>
              </div>

              <div className="space-y-3.5 text-sm pt-4 border-t border-slate-200 dark:border-[#262626]">
                <div className="flex items-center gap-3 text-slate-750 dark:text-[#D4D4D4] font-medium text-slate-800">
                  <MapPin className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-800 dark:text-[#D4D4D4] font-medium">
                  <Mail className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors truncate">
                    {PERSONAL_INFO.email}
                  </a>
                </div>
                <div className="flex items-center gap-3 text-slate-800 dark:text-[#D4D4D4] font-medium">
                  <Phone className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                  <span>{PERSONAL_INFO.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-800 dark:text-[#D4D4D4] font-medium">
                  <Briefcase className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                  <span>Springware IT Service (May 2025 – Present)</span>
                </div>
                <div className="flex items-center gap-3 text-slate-800 dark:text-[#D4D4D4] font-medium">
                  <GraduationCap className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                  <span>BCA Graduate (2024)</span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#262626]">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500 dark:text-[#8A8A8A] font-mono">Status:</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-800/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Open to Opportunities
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Tech Focus Box */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#262626] shadow-sm">
              <div className="text-xs font-mono text-slate-500 dark:text-[#A3A3A3] uppercase tracking-wider mb-2 font-semibold">
                Core Competencies
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B]">
                  Angular 14+
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B]">
                  Java
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B]">
                  Spring Boot
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-[#202020] text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] border border-orange-200 dark:border-[#FF6B00]/30 font-bold">
                  REST APIs
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B]">
                  TypeScript
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B]">
                  CRUD Systems
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-6">
                Passionate about clean UI, robust APIs, and dependable software.
              </h2>

              <div className="space-y-4 text-base sm:text-lg text-slate-700 dark:text-[#A3A3A3] leading-relaxed">
                <p>
                  I'm <strong className="text-slate-950 dark:text-white font-bold">Saurav Kote</strong>, a Software Developer with <strong className="text-slate-950 dark:text-white font-bold">1 year of professional experience</strong> in Angular, Java, and REST APIs. I enjoy building responsive web applications, creating user-friendly interfaces, and integrating reliable APIs.
                </p>
                <p>
                  My experience includes developing reusable Angular components, implementing client-side form validations, integrating CRUD REST APIs, working with Java and Spring Boot for basic backend API development, and building responsive admin dashboards and vendor portals.
                </p>
                <p>
                  I'm continuously improving my development skills and looking for opportunities to grow as a software engineer while delivering immediate value to engineering teams.
                </p>
              </div>

              {/* Highlights Checkmark List */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#1F1F1F]">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider font-mono mb-4">
                  Key Technical Execution Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {highlights.map((item, index) => (
                    <div key={index} className="flex items-start gap-2.5 text-sm text-slate-800 dark:text-[#D4D4D4] font-medium">
                      <CheckCircle className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-8 pt-6 flex flex-wrap items-center gap-4">
              <button
                id="about-resume-cta-btn"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white dark:bg-[#171717] hover:bg-slate-100 dark:hover:bg-[#242424] text-slate-900 dark:text-white border border-slate-300 dark:border-[#333333] hover:border-[#FF6B00] font-semibold text-sm transition-all shadow-sm"
              >
                <span>Read Full Resume</span>
                <ArrowRight className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
              </button>
              <a
                id="about-contact-cta-btn"
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FF6B00] hover:bg-[#EA580C] text-white dark:text-black font-bold text-sm transition-all shadow-md shadow-[#FF6B00]/20"
              >
                <span>Get In Touch</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
