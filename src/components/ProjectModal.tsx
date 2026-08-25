import { X, CheckCircle, Layers, Tag, Cpu } from 'lucide-react';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div
      id="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 dark:bg-black/80 backdrop-blur-md overflow-y-auto animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-[#141414] border border-slate-200 dark:border-[#333333] shadow-2xl p-6 sm:p-8 my-8 text-left max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-[#202020] hover:bg-slate-200 dark:hover:bg-[#2A2A2A] text-slate-600 dark:text-[#A3A3A3] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-[#333333] transition-colors"
          aria-label="Close project modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="mb-6 pr-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 dark:bg-[#FF6B00]/10 border border-orange-200 dark:border-[#FF6B00]/20 text-xs font-mono font-bold text-[#EA580C] dark:text-[#FF6B00] mb-2">
            <Tag className="w-3 h-3" />
            <span>{project.category}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white">
            {project.title}
          </h2>
          <p className="text-sm font-mono text-slate-500 dark:text-[#A3A3A3] mt-1">
            {project.tagline}
          </p>
        </div>

        {/* Technologies Strip */}
        <div className="flex flex-wrap gap-2 mb-6 pb-6 border-b border-slate-200 dark:border-[#242424]">
          {project.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-[#1F1F1F] text-xs font-mono text-slate-800 dark:text-[#D4D4D4] border border-slate-200 dark:border-[#2B2B2B]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Comprehensive Description */}
        <div className="space-y-6 text-sm text-slate-700 dark:text-[#D4D4D4]">
          <div>
            <h4 className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] uppercase tracking-wider mb-2 font-semibold">
              System Overview & Problem Solved
            </h4>
            <p className="leading-relaxed text-slate-700 dark:text-[#A3A3A3]">
              {project.description}
            </p>
          </div>

          {/* Metrics if available */}
          {project.metrics && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {project.metrics.map((m, mIdx) => (
                <div key={mIdx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#1A1A1A] border border-slate-200 dark:border-[#2B2B2B]">
                  <div className="text-base font-extrabold text-[#EA580C] dark:text-[#FF6B00]">{m.value}</div>
                  <div className="text-xs text-slate-600 dark:text-[#8A8A8A] font-medium">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Core Modules List */}
          <div>
            <h4 className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] uppercase tracking-wider mb-2.5 flex items-center gap-1.5 font-semibold">
              <Layers className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
              <span>Key Modules & Components</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.modules.map((mod, idx) => (
                <div key={idx} className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#1C1C1C] border border-slate-200 dark:border-[#292929] text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA580C] dark:bg-[#FF6B00]"></span>
                  <span>{mod}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Engineering Contributions */}
          <div>
            <h4 className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] uppercase tracking-wider mb-2.5 font-semibold">
              Saurav's Core Contributions & Technical Responsibilities
            </h4>
            <div className="space-y-2">
              {project.contributions.map((contrib, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-[#A3A3A3] font-medium">
                  <CheckCircle className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>{contrib}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Architecture Notes */}
          {project.architectureNotes && (
            <div className="p-4 rounded-2xl bg-orange-50/50 dark:bg-[#181818] border border-orange-200 dark:border-[#2B2B2B]">
              <div className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5" />
                <span>Architecture & Implementation Notes</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#8A8A8A] leading-relaxed">
                {project.architectureNotes}
              </p>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-6 border-t border-slate-200 dark:border-[#242424] flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500 dark:text-[#737373]">
            Saurav Ambadas Kote • Case Study
          </span>
          <button
            id="modal-done-btn"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#EA580C] text-white dark:text-black font-bold text-xs transition-colors shadow-md shadow-[#FF6B00]/20"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
}
