import { useState, FormEvent } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Copy, Check, AlertCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message cannot be empty';
    else if (formData.message.trim().length < 10) newErrors.message = 'Message must be at least 10 characters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 800);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setStatus('idle');
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative border-t border-slate-200 dark:border-[#1C1C1C] bg-white dark:bg-[#0B0B0B] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs font-bold text-[#EA580C] dark:text-[#FF6B00] tracking-wider uppercase bg-orange-50 dark:bg-[#FF6B00]/10 px-3 py-1 rounded-full border border-orange-200 dark:border-[#FF6B00]/20">
            07 / Contact
          </span>
          <div className="h-px bg-slate-200 dark:bg-[#262626] flex-1"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Details & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 dark:text-white tracking-tight mb-3">
                Let's Build Something Together
              </h2>
              <p className="text-base text-slate-600 dark:text-[#A3A3A3] leading-relaxed">
                Have an opportunity, project, or idea? Let's connect and discuss how I can contribute to your engineering team.
              </p>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3 pt-2">
              {/* Email Card with Copy Trigger */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] flex items-center justify-between gap-3 group hover:border-[#FF6B00] transition-colors shadow-sm">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-[#8A8A8A] uppercase">Email Directly</div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors truncate block"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  onClick={copyEmail}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#222222] hover:bg-slate-200 dark:hover:bg-[#2C2C2C] text-slate-600 dark:text-[#A3A3A3] hover:text-[#EA580C] dark:hover:text-[#FF6B00] border border-slate-200 dark:border-[#333333] transition-all shrink-0"
                  title="Copy email to clipboard"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] flex items-center gap-3.5 group hover:border-[#FF6B00] transition-colors shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-[#8A8A8A] uppercase">Direct Phone</div>
                  <a
                    href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                    className="text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-[#EA580C] dark:hover:text-[#FF6B00] transition-colors"
                  >
                    {PERSONAL_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] flex items-center gap-3.5 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#202020] border border-slate-200 dark:border-[#333333] flex items-center justify-center text-[#EA580C] dark:text-[#FF6B00] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-[#8A8A8A] uppercase">Location</div>
                  <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links Row */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#141414] border border-slate-200 dark:border-[#262626]">
              <div className="text-xs font-mono text-slate-500 dark:text-[#8A8A8A] uppercase tracking-wider mb-3 font-semibold">
                Professional Profiles
              </div>
              <div className="flex gap-3">
                <a
                  id="contact-github-btn"
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white dark:bg-[#1D1D1D] hover:bg-slate-100 dark:hover:bg-[#262626] text-slate-900 dark:text-white border border-slate-200 dark:border-[#333333] hover:border-[#FF6B00] text-xs font-bold transition-all shadow-sm"
                >
                  <Github className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
                  <span>GitHub</span>
                </a>
                <a
                  id="contact-linkedin-btn"
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white dark:bg-[#1D1D1D] hover:bg-slate-100 dark:hover:bg-[#262626] text-slate-900 dark:text-white border border-slate-200 dark:border-[#333333] hover:border-[#FF6B00] text-xs font-bold transition-all shadow-sm"
                >
                  <Linkedin className="w-4 h-4 text-[#EA580C] dark:text-[#FF6B00]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#171717] border border-slate-200 dark:border-[#2B2B2B] shadow-sm hover:shadow-lg transition-all">
              <h3 className="text-xl font-extrabold text-slate-950 dark:text-white mb-2">
                Send a Direct Inquiry
              </h3>
              <p className="text-xs text-slate-600 dark:text-[#A3A3A3] mb-6">
                Fill out the form below or write directly to <strong className="text-slate-950 dark:text-white">kotesaurav@gmail.com</strong>.
              </p>

              {status === 'success' ? (
                <div id="contact-form-success" className="p-6 rounded-2xl bg-emerald-50 dark:bg-[#132015] border border-emerald-300 dark:border-emerald-800/60 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 border border-emerald-300 dark:border-emerald-500/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    Inquiry Form Prepared Successfully
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-[#A3A3A3] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. Your message regarding "<strong className="text-slate-900 dark:text-white">{formData.subject}</strong>" has been recorded. You can also reach Saurav directly at <a href={`mailto:${PERSONAL_INFO.email}`} className="text-[#EA580C] dark:text-[#FF6B00] underline font-semibold">{PERSONAL_INFO.email}</a>.
                  </p>
                  <button
                    id="send-another-message-btn"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-[#1F1F1F] hover:bg-slate-800 dark:hover:bg-[#282828] text-white border border-slate-700 dark:border-[#383838] text-xs font-semibold transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form id="portfolio-contact-form" onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-mono text-slate-700 dark:text-[#D4D4D4] mb-1.5 font-semibold">
                        Full Name <span className="text-[#EA580C] dark:text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="e.g. Saurav Kote"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#121212] border text-slate-900 dark:text-white text-sm placeholder-slate-400 dark:placeholder-[#5A5A5A] transition-colors ${
                          errors.name ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-[#2D2D2D] focus:border-[#FF6B00]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-[11px] text-rose-500 dark:text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-mono text-slate-700 dark:text-[#D4D4D4] mb-1.5 font-semibold">
                        Email Address <span className="text-[#EA580C] dark:text-[#FF6B00]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#121212] border text-slate-900 dark:text-white text-sm placeholder-slate-400 dark:placeholder-[#5A5A5A] transition-colors ${
                          errors.email ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-[#2D2D2D] focus:border-[#FF6B00]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-500 dark:text-rose-400 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-700 dark:text-[#D4D4D4] mb-1.5 font-semibold">
                      Subject <span className="text-[#EA580C] dark:text-[#FF6B00]">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Opportunity / Project Collaboration / Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#121212] border text-slate-900 dark:text-white text-sm placeholder-slate-400 dark:placeholder-[#5A5A5A] transition-colors ${
                        errors.subject ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-[#2D2D2D] focus:border-[#FF6B00]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="text-[11px] text-rose-500 dark:text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-mono text-slate-700 dark:text-[#D4D4D4] mb-1.5 font-semibold">
                      Message <span className="text-[#EA580C] dark:text-[#FF6B00]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder="Describe your project, requirements, or hiring timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className={`w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#121212] border text-slate-900 dark:text-white text-sm placeholder-slate-400 dark:placeholder-[#5A5A5A] transition-colors resize-none ${
                        errors.message ? 'border-rose-500 focus:border-rose-500' : 'border-slate-200 dark:border-[#2D2D2D] focus:border-[#FF6B00]'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p className="text-[11px] text-rose-500 dark:text-rose-400 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit CTA */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-[#FF6B00] hover:bg-[#EA580C] text-white dark:text-black font-bold text-sm transition-all duration-200 shadow-md shadow-[#FF6B00]/25 hover:shadow-[#FF6B00]/40 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{status === 'submitting' ? 'Preparing Message...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
