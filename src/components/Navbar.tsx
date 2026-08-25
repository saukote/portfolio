import { useState, useEffect } from 'react';
import { Menu, X, FileText, Send, Sun, Moon } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({ theme, onToggleTheme, onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#0B0B0B]/90 backdrop-blur-md border-b border-slate-200 dark:border-[#262626] py-3 shadow-md shadow-slate-900/5 dark:shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 group text-left focus:outline-none"
            aria-label="Saurav Kote Home"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#171717] border border-slate-300 dark:border-[#2B2B2B] group-hover:border-[#FF6B00] flex items-center justify-center transition-all duration-200 shadow-sm">
              <span className="font-mono font-bold text-sm text-[#EA580C] dark:text-[#FF6B00] group-hover:scale-110 transition-transform">
                SK
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-base tracking-tight text-slate-900 dark:text-white group-hover:text-[#EA580C] dark:group-hover:text-[#FF6B00] transition-colors">
                Saurav Kote
              </span>
              <span className="text-[11px] text-slate-500 dark:text-[#A3A3A3] font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] animate-pulse"></span>
                Software Developer
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1 bg-slate-100/90 dark:bg-[#171717]/80 border border-slate-200 dark:border-[#2B2B2B] px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 relative ${
                    isActive
                      ? 'text-slate-900 dark:text-white bg-white dark:bg-[#262626] shadow-sm font-bold'
                      : 'text-slate-600 dark:text-[#A3A3A3] hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-[#202020]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-0.5 bg-[#FF6B00] rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Theme Switcher */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#242424] border border-slate-200 dark:border-[#333333] text-slate-700 dark:text-slate-200 hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle visual theme"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4 text-[#FF6B00]" />
              )}
            </button>

            <button
              id="nav-resume-btn"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-slate-800 dark:text-white bg-slate-100 hover:bg-slate-200 dark:bg-[#171717] dark:hover:bg-[#242424] border border-slate-200 dark:border-[#333333] hover:border-[#FF6B00] rounded-xl transition-all duration-200"
            >
              <FileText className="w-3.5 h-3.5 text-[#EA580C] dark:text-[#FF6B00]" />
              <span>Resume</span>
            </button>
            <button
              id="nav-contact-btn"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#EA580C] rounded-xl transition-all duration-200 shadow-md shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Contact Me</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-1.5">
            <button
              id="mobile-theme-toggle-btn"
              onClick={onToggleTheme}
              className="p-2 text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#333333] rounded-lg"
              title="Toggle theme"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-[#FF6B00]" />}
            </button>
            <button
              id="mobile-resume-quick-btn"
              onClick={onOpenResume}
              className="p-2 text-xs text-slate-700 dark:text-white bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#333333] rounded-lg"
              title="View Resume"
            >
              <FileText className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] text-slate-900 dark:text-white hover:text-[#FF6B00] focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden fixed inset-x-0 top-[60px] bg-white/98 dark:bg-[#0B0B0B]/98 border-b border-slate-200 dark:border-[#262626] backdrop-blur-xl px-6 py-6 transition-all duration-200 shadow-2xl"
        >
          <div className="flex flex-col gap-1.5 mb-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center justify-between py-2.5 px-3 rounded-xl text-sm font-medium text-left transition-colors ${
                  activeSection === item.id
                    ? 'text-[#EA580C] dark:text-[#FF6B00] bg-orange-50 dark:bg-[#171717] font-bold'
                    : 'text-slate-600 dark:text-[#A3A3A3] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#171717]'
                }`}
              >
                <span>{item.label}</span>
                {activeSection === item.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00]"></span>
                )}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 pt-4 border-t border-slate-200 dark:border-[#262626]">
            <button
              id="mobile-drawer-resume-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-100 dark:bg-[#171717] border border-slate-200 dark:border-[#333333] text-slate-900 dark:text-white text-sm font-medium hover:border-[#FF6B00]"
            >
              <FileText className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
              <span>View Full Resume</span>
            </button>
            <button
              id="mobile-drawer-contact-btn"
              onClick={() => scrollToSection('contact')}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FF6B00] text-white dark:text-black text-sm font-bold shadow-lg shadow-[#FF6B00]/20"
            >
              <Send className="w-4 h-4" />
              <span>Let's Talk</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
