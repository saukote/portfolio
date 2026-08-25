import { SERVICES } from '../data/portfolioData';
import { Layout, Network, Server, CheckSquare2, LayoutDashboard, Check } from 'lucide-react';

export function Services() {
  const serviceIcons = [
    Layout,
    Network,
    Server,
    CheckSquare2,
    LayoutDashboard,
  ];

  return (
    <section id="services" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-slate-50/60 dark:bg-[#0B0B0B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            03 / Services
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
              What I Can Do
            </h2>
            <p className="text-base text-slate-600 dark:text-[#A3A3A3] max-w-2xl">
              Specialized development capabilities focused on clean code, responsive layouts, and reliable API workflows.
            </p>
          </div>
        </div>

        {/* 5 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[index] || Layout;
            const isWide = index === 3 || index === 4;

            return (
              <div
                key={service.number}
                id={`service-card-${service.number}`}
                className={`p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-lg hover:-translate-y-1 ${
                  isWide ? 'lg:col-span-1 md:col-span-1' : ''
                }`}
              >
                <div>
                  {/* Top Row: Number & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-[#FF6B00]/10 border border-orange-200 dark:border-[#FF6B00]/20">
                      {service.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] group-hover:border-[#FF6B00] group-hover:bg-orange-50 dark:group-hover:bg-[#FF6B00]/10 text-[#EA580C] dark:text-[#FF6B00] flex items-center justify-center transition-all shadow-sm">
                      <Icon className="w-5 h-5 transition-transform group-hover:scale-110" />
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-xl font-extrabold text-slate-950 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors mb-1">
                    {service.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] mb-4">
                    {service.tagline}
                  </p>

                  {/* Main Description */}
                  <p className="text-sm text-slate-650 dark:text-[#A3A3A3] text-slate-700 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Key Deliverables */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-slate-150 border-slate-200 dark:border-[#242424]">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-800 dark:text-[#D4D4D4] font-medium">
                        <Check className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Tech Pills */}
                <div className="pt-4 border-t border-slate-200 dark:border-[#242424] flex flex-wrap gap-1.5">
                  {service.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#202020] text-[11px] font-mono text-slate-700 dark:text-[#A3A3A3] border border-slate-200 dark:border-[#2B2B2B]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
