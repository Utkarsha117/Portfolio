import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Languages,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
  Terminal,
} from 'lucide-react';
import Footer from '../components/Footer';
import SectionCard from '../components/SectionCard';
import SlideHeader from '../components/SlideHeader';
import { contactData, languagesData, personalInfo } from '../data/portfolioData';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  code: Code2,
  terminal: Terminal,
};

const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY || 'b1ba0580-7967-458a-8d3e-c0319e21655e';

export default function ContactSlide({ onSelectSlide }) {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formState.botcheck) return;

    setSubmitState({ status: 'submitting', message: '' });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          from_name: `${formState.name.trim()} (Portfolio Contact)`,
          name: formState.name.trim(),
          email: formState.email.trim(),
          subject: formState.subject.trim(),
          message: formState.message.trim(),
        }),
      });

      const result = await response.json();
      if (response.ok && result.success) {
        setSubmitState({
          status: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormState({ name: '', email: '', subject: '', message: '', botcheck: '' });
      } else {
        setSubmitState({
          status: 'error',
          message:
            result.message ||
            'Unable to send right now. Please try again or email me directly.',
        });
      }
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error while sending. Please check your connection or email me directly.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-7xl scroll-mt-20 py-8 sm:py-12"
      aria-label="Contact"
    >
      <SlideHeader
        badge="Get in touch"
        title={contactData.heading}
        subtitle={contactData.description}
      />

      {/* Reference-style 2+3 Grid Layout */}
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Left 2 Columns: Individual Glow Contact Cards */}
        <div className="space-y-4 lg:col-span-2">
          <SectionCard variant="white" className="flex items-center justify-between gap-3 p-4 sm:p-5">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex min-w-0 items-center gap-3.5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Mail className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Email
                </span>
                <span className="block truncate text-sm font-semibold text-slate-800 hover:text-orange-600">
                  {personalInfo.email}
                </span>
              </span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-orange-200 bg-orange-50 px-2.5 py-1.5 text-xs font-semibold text-orange-700 hover:bg-orange-100"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </SectionCard>

          <SectionCard variant="white" className="p-4 sm:p-5">
            <a href={personalInfo.phoneHref} className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Phone
                </span>
                <span className="block text-sm font-semibold text-slate-800 hover:text-orange-600">
                  {personalInfo.phone}
                </span>
              </span>
            </a>
          </SectionCard>

          <SectionCard variant="white" className="p-4 sm:p-5">
            <div className="flex items-center gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Location
                </span>
                <span className="block text-sm font-semibold text-slate-800">
                  {personalInfo.location}
                </span>
              </div>
            </div>
          </SectionCard>

          <SectionCard variant="orange" className="p-4 sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-orange-600 shadow-xs">
                <Languages className="h-5 w-5" />
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-700">
                  Languages
                </p>
                <div className="mt-1 flex flex-wrap gap-2">
                  {languagesData.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-orange-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-800"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-orange-200/80 pt-4">
              {personalInfo.socials.map((social) => {
                const Icon = iconMap[social.icon] || Github;
                return (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-xl border border-orange-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-orange-400 hover:text-orange-600"
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                    <span className="truncate">{social.label}</span>
                  </a>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Right 3 Columns: Web3Forms Message Card */}
        <SectionCard variant="white" className="lg:col-span-3">
          <h3 className="font-display text-xl font-bold text-slate-900">
            Send a Message
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Have an internship, project idea, or opportunity? Send a message directly to my inbox.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <input
              type="text"
              name="botcheck"
              value={formState.botcheck}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-orange-200 bg-orange-50/30 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formState.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-orange-200 bg-orange-50/30 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formState.subject}
                onChange={handleChange}
                placeholder="Internship / Software Role / Collaboration"
                className="w-full rounded-xl border border-orange-200 bg-orange-50/30 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formState.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-orange-200 bg-orange-50/30 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            {submitState.status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-800"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{submitState.message}</span>
              </div>
            )}

            {submitState.status === 'error' && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>
                  {submitState.message}{' '}
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="font-semibold underline hover:text-red-900"
                  >
                    {personalInfo.email}
                  </a>
                </span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitState.status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/30 transition-all hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {submitState.status === 'submitting' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </SectionCard>
      </div>

      <Footer onSelectSlide={onSelectSlide} />
    </section>
  );
}
