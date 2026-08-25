import { X, Printer, Download, Mail, Phone, MapPin, ExternalLink, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCE, PROJECTS, EDUCATION, SKILL_CATEGORIES } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-viewer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl bg-[#141414] border border-[#333333] shadow-2xl my-6 flex flex-col max-h-[92vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 sm:p-5 bg-slate-100 dark:bg-[#1A1A1A] border-b border-slate-200 dark:border-[#2B2B2B] flex items-center justify-between transition-colors">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#FF6B00]"></span>
            <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">
              Saurav_Ambadas_Kote_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="resume-print-btn"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#262626] hover:bg-slate-50 dark:hover:bg-[#333333] text-slate-900 dark:text-white text-xs font-bold border border-slate-200 dark:border-[#3A3A3A] transition-colors shadow-sm"
            >
              <Printer className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00]" />
              <span>Print / PDF</span>
            </button>
            <button
              id="resume-modal-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white dark:bg-[#262626] hover:bg-slate-50 dark:hover:bg-[#333333] text-slate-600 dark:text-[#A3A3A3] hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-[#333333] transition-colors shadow-sm"
              aria-label="Close resume"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted ATS-Friendly Paper View Container */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-white dark:bg-[#0F0F0F] text-slate-900 dark:text-white transition-colors">
          {/* Header */}
          <div className="border-b border-slate-200 dark:border-[#262626] pb-6">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight">
              {PERSONAL_INFO.name}
            </h1>
            <div className="text-base font-bold text-[#EA580C] dark:text-[#FF6B00] mt-1 font-mono">
              {PERSONAL_INFO.title} • Angular | Java | Spring Boot | REST APIs
            </div>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs font-mono text-slate-600 dark:text-[#A3A3A3] mt-3">
              <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-[#A3A3A3]">
                <Mail className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00]" />
                {PERSONAL_INFO.email}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-[#A3A3A3]">
                <Phone className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00]" />
                {PERSONAL_INFO.phone}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-medium text-slate-700 dark:text-[#A3A3A3]">
                <MapPin className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00]" />
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Executive Summary */}
          <div>
            <h2 className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] uppercase tracking-widest font-bold mb-2">
              Professional Summary
            </h2>
            <p className="text-sm text-slate-700 dark:text-[#D4D4D4] leading-relaxed">
              Software Developer with 1 year of professional experience specializing in Angular, Java, and REST APIs. Experienced in building responsive single-page web applications, engineering reusable UI components, implementing complex form validations, and integrating CRUD endpoints with backend services. Solid foundation in Java and Spring Boot for basic backend API development.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] uppercase tracking-widest font-bold mb-3">
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-[#262626]">
                <strong className="text-slate-950 dark:text-white block mb-1">Frontend:</strong>
                <span className="text-slate-700 dark:text-[#A3A3A3]">Angular, TypeScript, JavaScript, HTML5, CSS3, Bootstrap, Responsive UI</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-[#262626]">
                <strong className="text-slate-950 dark:text-white block mb-1">Backend & APIs:</strong>
                <span className="text-slate-700 dark:text-[#A3A3A3]">Java, Spring Boot, REST APIs, CRUD API Development, HTTP Interceptors</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-[#262626]">
                <strong className="text-slate-950 dark:text-white block mb-1">Testing & Tools:</strong>
                <span className="text-slate-700 dark:text-[#A3A3A3]">Postman, Git, GitHub, VS Code, IntelliJ IDEA</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#171717] border border-slate-200 dark:border-[#262626]">
                <strong className="text-slate-950 dark:text-white block mb-1">Core Practices:</strong>
                <span className="text-slate-700 dark:text-[#A3A3A3]">Reusable Components, Dynamic Forms, Form Validation, Bug Debugging</span>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] uppercase tracking-widest font-bold mb-4">
              Professional Experience
            </h2>
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="space-y-2.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h3 className="text-base font-bold text-slate-950 dark:text-white">
                      {exp.role} — <span className="text-[#EA580C] dark:text-[#FF6B00]">{exp.company}</span>
                    </h3>
                  </div>
                  <div className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A]">
                    {exp.period} | {exp.location}
                  </div>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-700 dark:text-[#A3A3A3] list-disc list-inside">
                  {exp.responsibilities.map((r, rIdx) => (
                    <li key={rIdx} className="leading-relaxed">
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Key Projects */}
          <div>
            <h2 className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] uppercase tracking-widest font-bold mb-3">
              Projects & Portals
            </h2>
            <div className="space-y-4">
              {PROJECTS.map((proj) => (
                <div key={proj.id} className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#161616] border border-slate-200 dark:border-[#262626] text-xs">
                  <div className="flex items-center justify-between mb-1">
                    <strong className="text-sm text-slate-950 dark:text-white font-bold">{proj.title}</strong>
                    <span className="text-[11px] font-mono text-[#EA580C] dark:text-[#FF6B00] font-semibold">{proj.category}</span>
                  </div>
                  <p className="text-slate-700 dark:text-[#A3A3A3] mb-2">{proj.summary}</p>
                  <div className="text-slate-500 dark:text-[#888] font-mono">
                    <strong className="text-slate-900 dark:text-white">Tech:</strong> {proj.technologies.join(', ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] uppercase tracking-widest font-bold mb-2">
              Education
            </h2>
            {EDUCATION.map((edu, idx) => (
              <div key={idx} className="text-xs text-slate-700 dark:text-[#D4D4D4] space-y-1">
                <div className="flex justify-between font-bold text-slate-950 dark:text-white text-sm">
                  <span>{edu.degree}</span>
                  <span className="text-[#EA580C] dark:text-[#FF6B00] font-mono">{edu.year}</span>
                </div>
                <div className="text-slate-600 dark:text-[#A3A3A3]">
                  {edu.institution} • {edu.university}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-[#888]">
                  HSC: 80% • SSC: 68%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
