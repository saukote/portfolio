import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Code2, Server, Wrench, Layers, Terminal } from 'lucide-react';

export function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categoryIcons: Record<string, typeof Code2> = {
    frontend: Code2,
    backend: Server,
    tools: Wrench,
    development: Layers,
  };

  const displayedCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-white dark:bg-[#0E0E0E] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            02 / Skills
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
              Technical Stack & Capabilities
            </h2>
            <p className="text-base text-slate-600 dark:text-[#A3A3A3] max-w-2xl">
              A breakdown of technologies and development practices utilized across frontend, backend API integration, and tooling.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] p-1.5 rounded-2xl w-fit shadow-sm">
            <button
              id="skills-filter-all"
              onClick={() => setActiveCategory('all')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#FF6B00] text-white dark:text-black font-bold shadow-md shadow-[#FF6B00]/20'
                  : 'text-slate-700 dark:text-[#A3A3A3] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#222222]'
              }`}
            >
              All Skills
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                id={`skills-filter-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#FF6B00] text-white dark:text-black font-bold shadow-md shadow-[#FF6B00]/20'
                    : 'text-slate-700 dark:text-[#A3A3A3] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#222222]'
                }`}
              >
                {cat.title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid by Category */}
        <div className="space-y-12">
          {displayedCategories.map((category) => {
            const IconComponent = categoryIcons[category.id] || Terminal;
            return (
              <div key={category.id} className="space-y-4">
                {/* Category Header */}
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-orange-50 dark:bg-[#171717] border border-orange-200 dark:border-[#2B2B2B] text-[#EA580C] dark:text-[#FF6B00] shadow-sm">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-950 dark:text-white tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#8A8A8A] font-mono">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Cards for each skill */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      id={`skill-card-${category.id}-${sIdx}`}
                      className={`p-5 rounded-2xl bg-white dark:bg-[#171717] border transition-all duration-200 group hover:-translate-y-0.5 shadow-sm hover:shadow-md ${
                        skill.highlight
                          ? 'border-slate-300 dark:border-[#333333] hover:border-[#FF6B00]'
                          : 'border-slate-200 dark:border-[#242424] hover:border-[#FF6B00]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-[#EA580C] dark:bg-[#FF6B00]"></span>
                          <h4 className="text-base font-bold text-slate-950 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors">
                            {skill.name}
                          </h4>
                        </div>
                        {skill.highlight && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-50 dark:bg-[#FF6B00]/10 text-[#EA580C] dark:text-[#FF6B00] border border-orange-200 dark:border-[#FF6B00]/30 font-bold">
                            Core
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#A3A3A3] leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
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
