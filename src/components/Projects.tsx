import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';
import { ArrowUpRight, Star, Layers, CheckCircle2 } from 'lucide-react';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'admin', label: 'Admin Portals' },
    { id: 'vendor', label: 'Vendor Systems' },
  ];

  const filteredProjects =
    filter === 'all'
      ? PROJECTS
      : filter === 'admin'
      ? PROJECTS.filter((p) => p.id.includes('admin'))
      : PROJECTS.filter((p) => p.id.includes('vendor'));

  return (
    <section id="projects" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-slate-50/50 dark:bg-[#0B0B0B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            05 / Projects
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-2">
              Featured Case Studies
            </h2>
            <p className="text-base text-slate-600 dark:text-[#A3A3A3] max-w-2xl">
              Real-world administrative portals and management systems engineered with Angular, Java Spring Boot, and REST APIs.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] p-1.5 rounded-2xl w-fit shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat.id}
                id={`project-filter-${cat.id}`}
                onClick={() => setFilter(cat.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                  filter === cat.id
                    ? 'bg-[#FF6B00] text-white dark:text-black font-bold shadow-md shadow-[#FF6B00]/20'
                    : 'text-slate-700 dark:text-[#A3A3A3] hover:text-slate-950 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#222222]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;
            const gridSpan = isFeatured
              ? 'lg:col-span-12'
              : 'lg:col-span-6';

            return (
              <div
                key={project.id}
                id={`project-card-${project.id}`}
                className={`${gridSpan} rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] transition-all duration-300 overflow-hidden group shadow-sm hover:shadow-xl flex flex-col justify-between hover:-translate-y-1`}
              >
                <div className="p-6 sm:p-8">
                  {/* Top Bar: Category, Featured Pill, Action Arrow */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-slate-700 dark:text-[#A3A3A3] px-3 py-1 rounded-lg bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#2B2B2B]">
                        {project.category}
                      </span>
                      {isFeatured && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-[#EA580C] dark:text-[#FF6B00] bg-orange-50 dark:bg-[#FF6B00]/10 px-2.5 py-0.5 rounded-full border border-orange-200 dark:border-[#FF6B00]/30">
                          <Star className="w-3 h-3 fill-[#EA580C] dark:fill-[#FF6B00]" />
                          Featured Showcase
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#202020] text-slate-700 dark:text-[#A3A3A3] group-hover:text-white dark:group-hover:text-black group-hover:bg-[#FF6B00] transition-all"
                      title="Inspect Details"
                      aria-label={`View details for ${project.title}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-[#8A8A8A] mb-4">
                    {project.tagline}
                  </p>

                  {/* Project Summary */}
                  <p className="text-sm text-slate-700 dark:text-[#A3A3A3] leading-relaxed mb-6">
                    {project.summary}
                  </p>

                  {/* Key Modules Pill Strip */}
                  <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-[#242424]">
                    <div className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Key Application Modules:</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.modules.map((mod, mIdx) => (
                        <span
                          key={mIdx}
                          className="px-2.5 py-1 rounded-md bg-white dark:bg-[#1C1C1C] text-xs font-medium text-slate-900 dark:text-[#D4D4D4] border border-slate-200 dark:border-[#2B2B2B] shadow-sm"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Top 3 Contributions Preview */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-xs font-mono text-slate-500 dark:text-[#737373] uppercase tracking-wider font-semibold">
                      Key Technical Contributions:
                    </h4>
                    {project.contributions.slice(0, isFeatured ? 4 : 3).map((item, cIdx) => (
                      <div key={cIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-[#A3A3A3] font-medium">
                        <CheckCircle2 className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Bar: Technologies & Details Trigger */}
                <div className="px-6 sm:px-8 py-4 bg-slate-50 dark:bg-[#141414] border-t border-slate-200 dark:border-[#242424] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 6).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-white dark:bg-[#1F1F1F] text-[11px] font-mono text-slate-700 dark:text-[#A3A3A3] border border-slate-200 dark:border-[#2D2D2D]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    id={`view-details-${project.id}-btn`}
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] hover:text-black dark:hover:text-[#FFA756] transition-colors py-1 group/btn"
                  >
                    <span>Inspect Full Architecture</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
