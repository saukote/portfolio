import { EDUCATION, PROFESSIONAL_HIGHLIGHTS } from '../data/portfolioData';
import { GraduationCap, CheckCircle2, Layout, Network, Code2, Database, SlidersHorizontal, Server } from 'lucide-react';

export function Education() {
  const highlightIcons = [
    Layout,
    Network,
    Code2,
    Database,
    SlidersHorizontal,
    Server,
  ];

  return (
    <section id="education" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-white dark:bg-[#0E0E0E] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            06 / Education & Highlights
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Education Record */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
                Education & Degree
              </h2>
              <p className="text-base text-slate-600 dark:text-[#A3A3A3]">
                Formal academic foundation in computer applications, programming, and software engineering.
              </p>
            </div>

            {EDUCATION.map((edu, index) => (
              <div
                key={index}
                id={`education-card-${index}`}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] relative overflow-hidden shadow-sm hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] mb-5 shadow-sm">
                  <GraduationCap className="w-6 h-6" />
                </div>

                <span className="inline-block px-3 py-1 rounded-full bg-orange-50 dark:bg-[#FF6B00]/10 border border-orange-200 dark:border-[#FF6B00]/20 text-xs font-mono font-bold text-[#EA580C] dark:text-[#FF6B00] mb-3">
                  {edu.year}
                </span>

                <h3 className="text-xl font-extrabold text-slate-950 dark:text-white mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm font-semibold text-slate-700 dark:text-[#D4D4D4] mb-0.5">
                  {edu.institution}
                </p>
                <p className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] mb-5">
                  {edu.university}
                </p>

                {/* Academic Scores Strip */}
                {edu.academics && (
                  <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-200 dark:border-[#262626] mb-4">
                    {edu.academics.map((item, aIdx) => (
                      <div key={aIdx} className="text-center p-2 rounded-xl bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-[#242424]">
                        <div className="text-sm font-bold text-[#EA580C] dark:text-[#FF6B00] font-mono">{item.score}</div>
                        <div className="text-[11px] text-slate-500 dark:text-[#888888] font-mono">{item.label}</div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-xs text-slate-600 dark:text-[#A3A3A3] leading-relaxed">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          {/* Right Column: Professional Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
                Professional Highlights
              </h2>
              <p className="text-base text-slate-600 dark:text-[#A3A3A3]">
                Core engineering principles applied consistently across all project and portal deliverables.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROFESSIONAL_HIGHLIGHTS.map((item, index) => {
                const IconComponent = highlightIcons[index] || CheckCircle2;
                return (
                  <div
                    key={index}
                    id={`highlight-card-${index}`}
                    className="p-5 rounded-2xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00]/70 transition-all duration-200 group shadow-sm hover:shadow-md"
                  >
                    <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] group-hover:border-[#FF6B00] group-hover:bg-orange-50 dark:group-hover:bg-[#FF6B00]/10 text-[#EA580C] dark:text-[#FF6B00] flex items-center justify-center mb-3 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-[#A3A3A3] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
