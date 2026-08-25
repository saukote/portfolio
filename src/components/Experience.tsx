import { EXPERIENCE } from '../data/portfolioData';
import { Briefcase, Calendar, MapPin, CheckCircle2, Layers } from 'lucide-react';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-white dark:bg-[#0D0D0D] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            04 / Experience
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
            Work Experience
          </h2>
          <p className="text-base text-slate-600 dark:text-[#A3A3A3] max-w-2xl">
            Professional track record of building production web interfaces, API integrations, and administrative systems.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-slate-200 dark:border-[#262626] space-y-12 ml-2 sm:ml-4">
          {EXPERIENCE.map((exp, index) => (
            <div key={index} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1 flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-white dark:bg-[#0B0B0B] border-2 border-[#EA580C] dark:border-[#FF6B00] flex items-center justify-center shadow-md shadow-[#FF6B00]/30">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#EA580C] dark:bg-[#FF6B00]"></div>
                </div>
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] group-hover:border-[#FF6B00] transition-all duration-300 shadow-sm hover:shadow-lg">
                {/* Header row */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-200 dark:border-[#242424]">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-[#FF6B00]/10 border border-orange-200 dark:border-[#FF6B00]/30 text-[#EA580C] dark:text-[#FF6B00] font-mono text-xs font-bold mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                      <span className="text-slate-400 dark:text-[#888]">•</span>
                      <span>{exp.status}</span>
                    </div>
                    <h3 className="text-2xl font-extrabold text-slate-950 dark:text-white">
                      {exp.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-[#A3A3A3] mt-1 font-medium">
                      <span className="text-slate-900 dark:text-white font-bold flex items-center gap-1.5">
                        <Briefcase className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-slate-500 dark:text-[#8A8A8A]">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 md:max-w-xs justify-start md:justify-end">
                    {exp.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] text-xs font-mono text-slate-800 dark:text-[#D4D4D4] border border-slate-200 dark:border-[#2D2D2D] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Role Summary */}
                <p className="text-sm sm:text-base text-slate-700 dark:text-[#D4D4D4] leading-relaxed mb-6">
                  {exp.summary}
                </p>

                {/* Key Modules Engineered Box */}
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-[#242424] mb-6">
                  <div className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Modules & Core Systems Engineered:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.modules.map((mod, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-3 py-1 rounded-lg bg-white dark:bg-[#1C1C1C] text-xs font-semibold text-slate-900 dark:text-white border border-slate-200 dark:border-[#2B2B2B] shadow-sm"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Responsibilities list */}
                <div>
                  <h4 className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] uppercase tracking-wider mb-3 font-semibold">
                    Detailed Contributions & Responsibilities:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-[#A3A3A3] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
