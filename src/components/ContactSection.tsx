import { useEffect, useState, FormEvent } from 'react';
import { MessageCircle, CheckCircle2, Phone, Send, Loader2, AlertCircle } from 'lucide-react';

interface ContactSectionProps {
  prefillSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  businessName: string;
  phone: string;
  serviceRequired: string;
  budget: string;
  customBudget: string;
  message: string;
}

const SERVICE_OPTIONS = [
  'Real Estate Websites',
  'Medical & Healthcare Websites',
  'Barber & Salon Websites',
  'Car Wash & Automotive Websites',
  'E-commerce Websites',
  'Industrial & Manufacturing Websites',
  'Custom Web Solution',
];

const BUDGET_OPTIONS = [
  '$300 – $500 USD',
  '$500 – $1,500 USD',
  '$1,000 – $2,000 USD',
  '$2,000 – $3,000 USD',
  'Custom Budget',
];

export default function ContactSection({ prefillSubject }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    businessName: '',
    phone: '',
    serviceRequired: 'Real Estate Websites',
    budget: '',
    customBudget: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefillSubject) {
      setForm((prev) => ({
        ...prev,
        serviceRequired: prefillSubject,
        message: `Hi, I am interested in a professional website design similar to "${prefillSubject}".`,
      }));
      setSubmitted(false);
    }
  }, [prefillSubject]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    let finalBudget = form.budget;
    if (form.budget === 'Custom Budget') {
      if (!form.customBudget.trim()) {
        setError('Please enter your custom budget amount.');
        return;
      }
      finalBudget = `Custom Budget: ${form.customBudget.trim()}`;
    }

    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          businessName: form.businessName.trim(),
          phone: form.phone.trim(),
          serviceRequired: form.serviceRequired,
          budget: finalBudget,
          message: trimmedMessage || '(No additional message provided)',
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'An error occurred while submitting your inquiry. Please try again or contact us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildWhatsAppInquiryUrl = () => {
    const finalBudgetVal = form.budget === 'Custom Budget' ? `Custom Budget: ${form.customBudget.trim()}` : form.budget;
    const lines = [
      `Hello Nexora Web Solutions,`,
      `Name: ${form.name.trim() || 'Client'}`,
      form.businessName.trim() ? `Business: ${form.businessName.trim()}` : '',
      form.email.trim() ? `Email: ${form.email.trim()}` : '',
      form.phone.trim() ? `Phone/WhatsApp: ${form.phone.trim()}` : '',
      `Service: ${form.serviceRequired}`,
      finalBudgetVal ? `Budget: ${finalBudgetVal}` : '',
      form.message.trim() ? `Message: ${form.message.trim()}` : '',
    ].filter(Boolean);
    return `https://wa.me/923408417716?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 relative bg-gradient-to-b from-[#050811] to-[#070D1C] text-white border-b border-slate-800/80 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full bg-blue-600/15 blur-3xl"
      />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Heading & WhatsApp CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-blue-400 mb-2">Get Started &amp; Free Quote</p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight mb-4"
                style={{ textWrap: 'balance' }}
              >
                Let&apos;s Build Your Website
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                Have a business? Let&apos;s create a professional online presence for it. Fill out our project form or reach out directly on WhatsApp.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#0B1222] border border-slate-800 space-y-5">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">WhatsApp</p>
                  <a
                    href="https://wa.me/923408417716"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xl font-semibold text-white hover:text-emerald-400 transition-colors tabular-nums"
                  >
                    03408417716
                  </a>
                </div>
              </div>

              <a
                href="https://wa.me/923408417716"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg shadow-lg shadow-emerald-950/40 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Right Column: Professional Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1222] border border-slate-800 shadow-2xl">
              {submitted ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-emerald-400" />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Inquiry Sent Successfully!
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Thank you, <span className="text-white font-semibold">{form.name}</span>. Your project details have been sent to our agency team. We will review your requirements and get back to you shortly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppInquiryUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Also Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          email: '',
                          businessName: '',
                          phone: '',
                          serviceRequired: 'Real Estate Websites',
                          budget: '',
                          customBudget: '',
                          message: '',
                        });
                      }}
                      className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200 mb-2">
                        Name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200 mb-2">
                        Email <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@business.com"
                        className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-business" className="block text-sm font-medium text-slate-200 mb-2">
                        Business Name <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-business"
                        type="text"
                        value={form.businessName}
                        onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                        placeholder="Your company or brand"
                        className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-200 mb-2">
                        Phone / WhatsApp <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="text"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-service" className="block text-sm font-medium text-slate-200 mb-2">
                        Service Required <span className="text-blue-400">*</span>
                      </label>
                      <select
                        id="contact-service"
                        value={form.serviceRequired}
                        onChange={(e) => setForm({ ...form, serviceRequired: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B1222] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className="block text-sm font-medium text-slate-200 mb-2">
                        Project Budget <span className="text-slate-500 font-normal">(Optional)</span>
                      </label>
                      <select
                        id="contact-budget"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-white bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
                      >
                        <option value="" className="bg-[#0B1222] text-slate-400">Select budget range (USD)...</option>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt} className="bg-[#0B1222] text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                      {form.budget === 'Custom Budget' && (
                        <div className="mt-3">
                          <input
                            type="text"
                            value={form.customBudget}
                            onChange={(e) => setForm({ ...form, customBudget: e.target.value })}
                            placeholder="Enter custom budget amount (e.g. $4,500 USD)"
                            className="w-full px-4 py-2.5 text-sm text-white placeholder-slate-500 bg-[#050811] border border-blue-500/60 rounded-lg focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400 transition-colors"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200 mb-2">
                      Project Details &amp; Message <span className="text-slate-500 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Tell us about your business, features you need, and any reference designs..."
                      className="w-full px-4 py-3 text-sm text-white placeholder-slate-500 bg-[#050811] border border-slate-700/90 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors resize-y"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-300 flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-5 h-5 shrink-0 text-red-400" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-70 rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 shadow-lg shadow-blue-900/40"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Send Inquiry &amp; Get Quote
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                    <p className="text-xs text-slate-400">
                      🔒 Secure submission &middot; Instant agency review
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
