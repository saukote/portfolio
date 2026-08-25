import { ArrowDown, FileText, Github, Linkedin, Mail, Phone, Code2, Database } from 'lucide-react';
import { PERSONAL_INFO, HERO_METRICS } from '../data/portfolioData';

interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-white dark:bg-[#0B0B0B] transition-colors"
    >
      {/* Subtle Background Ambient Accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#FF6B00]/10 dark:bg-[#FF6B00]/8 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute -top-10 right-10 w-96 h-96 bg-[#FF8A1F]/10 dark:bg-[#FF8A1F]/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      {/* Grid line accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E2E8F0_1px,transparent_1px),linear-gradient(to_bottom,#E2E8F0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#171717_1px,transparent_1px),linear-gradient(to_bottom,#171717_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-60 dark:opacity-30 pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] w-fit mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B00]"></span>
              </span>
              <span className="text-xs font-mono text-slate-800 dark:text-[#D4D4D4] font-semibold tracking-wide">
                Available for Software Development Roles
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-950 dark:text-white tracking-tight leading-[1.08] mb-2">
              Hello, I'm <br />
              <span className="text-slate-950 dark:text-white">Saurav Kote</span>
            </h1>

            {/* Title Highlight */}
            <div className="mb-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#FF6B00] dark:text-[#FF6B00]">
                Full Stack Developer
              </h2>
              <p className="font-mono text-xs sm:text-sm text-slate-600 dark:text-[#A3A3A3] mt-2.5 tracking-wider uppercase font-bold">
                ANGULAR • JAVA • SPRING BOOT • REST APIS
              </p>
            </div>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-slate-700 dark:text-[#A3A3A3] leading-relaxed max-w-2xl mb-8">
              I build responsive web applications using <strong className="text-slate-950 dark:text-white font-bold">Angular</strong>, <strong className="text-slate-950 dark:text-white font-bold">Java</strong>, <strong className="text-slate-950 dark:text-white font-bold">Spring Boot</strong>, and <strong className="text-slate-950 dark:text-white font-bold">REST APIs</strong>, with a focus on clean interfaces, reusable component systems, and reliable API integration.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                id="hero-view-projects-btn"
                onClick={scrollToProjects}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#FF6B00] hover:bg-[#EA580C] text-white dark:text-black font-bold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40 hover:-translate-y-0.5"
              >
                <span>View My Projects</span>
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                id="hero-download-resume-btn"
                onClick={onOpenResume}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#212121] text-slate-900 dark:text-white border border-slate-300 dark:border-[#333333] hover:border-[#FF6B00] font-semibold text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
              >
                <FileText className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Social & Contact Strip */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-slate-200 dark:border-[#1F1F1F]">
              <span className="text-xs font-mono text-slate-500 dark:text-[#737373] uppercase tracking-wider font-semibold">
                Connect:
              </span>
              <div className="flex items-center gap-2">
                <a
                  id="hero-github-link"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#262626] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  id="hero-linkedin-link"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#262626] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  id="hero-email-link"
                  href={`mailto:${PERSONAL_INFO.email}`}
                  aria-label="Email Saurav"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#262626] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  id="hero-phone-link"
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  aria-label="Call Saurav"
                  className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#262626] border border-slate-200 dark:border-[#2B2B2B] hover:border-[#FF6B00] text-slate-700 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-all"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
              <span className="hidden sm:inline-block text-xs text-slate-400">•</span>
              <span className="text-xs text-slate-600 dark:text-[#8A8A8A] font-mono font-medium">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>

          {/* Right Column: Hero Visual & Identity Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto aspect-square flex items-center justify-center">
              {/* Outer Decorative Ring */}
              <div className="absolute inset-0 rounded-full border border-slate-300 dark:border-[#2B2B2B] border-dashed animate-[spin_60s_linear_infinite] pointer-events-none"></div>

              {/* Glowing Ambient Halo */}
              <div className="absolute w-72 h-72 rounded-full bg-gradient-to-tr from-[#FF6B00]/25 to-transparent blur-2xl pointer-events-none"></div>

              {/* Central Identity Card / Visual Badge */}
              <div className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-white dark:bg-[#141414] border-2 border-slate-200 dark:border-[#262626] shadow-xl p-6 flex flex-col justify-between overflow-hidden group hover:border-[#FF6B00] transition-all duration-300">
                {/* Background Code Watermark */}
                <div className="absolute right-2 top-2 font-mono text-[10px] text-slate-200 dark:text-[#242424] select-none leading-3 pointer-events-none">
                  {`@Component({\n  selector: 'app-root',\n  templateUrl: './app'\n})\nexport class App {}`}
                </div>

                {/* Top Card Bar */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#EA580C] dark:bg-[#FF6B00]"></span>
                    <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-[#333333]"></span>
                    <span className="w-3 h-3 rounded-full bg-slate-300 dark:bg-[#333333]"></span>
                  </div>
                  <div className="px-2 py-0.5 rounded-full bg-orange-50 dark:bg-[#202020] border border-orange-200 dark:border-[#2B2B2B] text-[10px] font-mono text-[#EA580C] dark:text-[#FF6B00] font-bold">
                    v1.0 • Dev
                  </div>
                </div>

                {/* Center Avatar Representation */}
                <div className="flex flex-col items-center justify-center my-auto">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-[#1C1C1C] dark:to-[#0D0D0D] border border-slate-300 dark:border-[#333333] group-hover:border-[#FF6B00] flex items-center justify-center relative shadow-sm mb-3 transition-colors">
                    <div className="w-16 h-16 rounded-xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#262626] flex items-center justify-center text-center shadow-inner">
                      <span className="font-mono text-2xl font-extrabold text-[#EA580C] dark:text-[#FF6B00]">
                        SK
                      </span>
                    </div>
                    <span className="absolute -bottom-1 -right-1 p-1 rounded-full bg-white dark:bg-[#0B0B0B] border border-[#FF6B00] text-[#EA580C] dark:text-[#FF6B00] shadow-sm">
                      <Code2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white tracking-tight">
                    Saurav Ambadas Kote
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#A3A3A3] font-mono">
                    Pune / Mumbai, India
                  </p>
                </div>

                {/* Bottom Tech Pills */}
                <div className="flex items-center justify-center gap-1.5 pt-2 border-t border-slate-200 dark:border-[#1F1F1F]">
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1F1F1F] text-slate-800 dark:text-[#D4D4D4] border border-slate-200 dark:border-[#2D2D2D]">
                    Angular
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#1F1F1F] text-slate-800 dark:text-[#D4D4D4] border border-slate-200 dark:border-[#2D2D2D]">
                    Java
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-orange-50 dark:bg-[#FF6B00]/10 text-[#EA580C] dark:text-[#FF6B00] border border-orange-200 dark:border-[#FF6B00]/30 font-semibold">
                    REST APIs
                  </span>
                </div>
              </div>

              {/* Floating Code Widget 1: Spring Boot */}
              <div className="absolute -top-4 -right-2 sm:-right-6 z-20 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#171717]/95 border border-slate-200 dark:border-[#333333] shadow-lg backdrop-blur-md flex items-center gap-2 hover:border-[#FF6B00] transition-colors">
                <Database className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
                <div className="text-left">
                  <div className="text-[10px] font-mono text-slate-500 dark:text-[#A3A3A3]">Backend API</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Spring Boot + CRUD</div>
                </div>
              </div>

              {/* Floating Code Widget 2: Angular Component */}
              <div className="absolute -bottom-4 -left-2 sm:-left-6 z-20 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-[#171717]/95 border border-slate-200 dark:border-[#333333] shadow-lg backdrop-blur-md flex items-center gap-2 hover:border-[#FF6B00] transition-colors">
                <div className="w-2 h-2 rounded-full bg-[#FF6B00]"></div>
                <div className="text-left">
                  <div className="text-[10px] font-mono text-slate-500 dark:text-[#A3A3A3]">Frontend Core</div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">Angular Reactive Forms</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Statistics Section */}
        <div className="mt-16 sm:mt-20 pt-10 border-t border-slate-200 dark:border-[#1C1C1C]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {HERO_METRICS.map((metric, index) => (
              <div
                key={index}
                id={`hero-metric-card-${index}`}
                className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#262626] hover:border-[#FF6B00] shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-2xl sm:text-3xl font-extrabold text-slate-950 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors">
                    {metric.value}
                  </span>
                  <span className="text-xs font-mono text-[#EA580C] dark:text-[#FF6B00] font-bold">
                    {metric.unit}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white mb-0.5">
                  {metric.label}
                </div>
                <div className="text-xs text-slate-600 dark:text-[#8A8A8A]">
                  {metric.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
