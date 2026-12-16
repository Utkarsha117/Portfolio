import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Send,
  Terminal,
} from 'lucide-react';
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

export default function ContactSlide() {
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
      className="scroll-mt-16 border-t border-[#30291F] bg-[#141414] py-20 sm:py-28"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideHeader
          badge="Contact"
          title={contactData.heading}
          subtitle={contactData.description}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Columns: Clean Editorial Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="divide-y divide-[#30291F] rounded-xl border border-[#30291F] bg-[#0B0B0B] px-6">
              <div className="flex items-center justify-between gap-3 py-5">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A9A49B]">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1 block truncate text-sm font-medium text-[#F5F1E8] transition-colors hover:text-[#D4AF70]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#30291F] px-2.5 py-1.5 text-xs font-medium text-[#A9A49B] transition-colors hover:border-[#D4AF70]/60 hover:text-[#D4AF70]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#D4AF70]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A9A49B]">
                  Phone
                </p>
                <a
                  href={personalInfo.phoneHref}
                  className="mt-1 block text-sm font-medium text-[#F5F1E8] transition-colors hover:text-[#D4AF70]"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A9A49B]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                  {personalInfo.location}
                </p>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A9A49B]">
                  Languages
                </p>
                <p className="mt-1 text-sm font-medium text-[#F5F1E8]">
                  {languagesData.join(' · ')}
                </p>
              </div>

              <div className="py-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#A9A49B]">
                  Profiles
                </p>
                <div className="mt-2.5 flex items-center gap-5">
                  {personalInfo.socials.map((social) => {
                    const Icon = iconMap[social.icon] || Github;
                    return (
                      <a
                        key={social.label}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        className="text-[#A9A49B] transition-colors hover:text-[#D4AF70]"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Web3Forms Form */}
          <SectionCard surface="primary" hoverable={false} className="lg:col-span-7">
            <h3 className="font-display text-lg font-medium text-[#F5F1E8]">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-[#A9A49B]">
              Reach out directly regarding internships, software engineering roles, or collaborations.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                    className="mb-1.5 block text-xs font-medium text-[#A9A49B]"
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
                    className="w-full rounded-md border border-[#30291F] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A9A49B]/45 outline-none transition focus:border-[#D4AF70]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#A9A49B]"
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
                    className="w-full rounded-md border border-[#30291F] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A9A49B]/45 outline-none transition focus:border-[#D4AF70]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#A9A49B]"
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
                  className="w-full rounded-md border border-[#30291F] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A9A49B]/45 outline-none transition focus:border-[#D4AF70]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#A9A49B]"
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
                  className="w-full resize-none rounded-md border border-[#30291F] bg-[#141414] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#A9A49B]/45 outline-none transition focus:border-[#D4AF70]"
                />
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>
                    {submitState.message}{' '}
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-medium underline hover:text-red-200"
                    >
                      {personalInfo.email}
                    </a>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D4AF70] px-6 py-2.5 text-sm font-medium text-[#0B0B0B] transition-colors hover:bg-[#E2C28A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitState.status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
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
      </div>
    </section>
  );
}
