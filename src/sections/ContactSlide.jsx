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
      className="scroll-mt-16 border-t border-[#393126]/60 bg-[#141414] py-20 sm:py-28"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideHeader
          badge="Get in touch"
          title={contactData.heading}
          subtitle={contactData.description}
        />

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Left 2 Columns: Direct Contact Details & Languages */}
          <div className="space-y-4 lg:col-span-2">
            <SectionCard className="flex items-center justify-between gap-3 p-5 sm:p-5">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex min-w-0 items-center gap-3.5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B4AD]">
                    Email
                  </span>
                  <span className="block truncate text-sm font-semibold text-[#F5F1E8] hover:text-[#E8C98A]">
                    {personalInfo.email}
                  </span>
                </span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#393126] bg-[#141414] px-2.5 py-1.5 text-xs font-semibold text-[#D4AF70] transition-colors hover:border-[#D4AF70]"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </SectionCard>

            <SectionCard className="p-5 sm:p-5">
              <a href={personalInfo.phoneHref} className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                  <Phone className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B4AD]">
                    Phone
                  </span>
                  <span className="block text-sm font-semibold text-[#F5F1E8] hover:text-[#E8C98A]">
                    {personalInfo.phone}
                  </span>
                </span>
              </a>
            </SectionCard>

            <SectionCard className="p-5 sm:p-5">
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#B8B4AD]">
                    Location
                  </span>
                  <span className="block text-sm font-semibold text-[#F5F1E8]">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </SectionCard>

            <SectionCard className="p-5 sm:p-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#393126] bg-[#141414] text-[#D4AF70]">
                  <Languages className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B8B4AD]">
                    Languages
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-2">
                    {languagesData.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-[#393126] bg-[#141414] px-3 py-0.5 text-xs font-medium text-[#E8C98A]"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#393126] pt-4">
                {personalInfo.socials.map((social) => {
                  const Icon = iconMap[social.icon] || Github;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-xl border border-[#393126] bg-[#141414] px-3 py-2 text-xs font-medium text-[#B8B4AD] transition-colors hover:border-[#D4AF70]/60 hover:text-[#E8C98A]"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#D4AF70]" />
                      <span className="truncate">{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </SectionCard>
          </div>

          {/* Right 3 Columns: Working Web3Forms Message Card */}
          <SectionCard className="lg:col-span-3">
            <h3 className="font-display text-xl font-bold text-[#F5F1E8]">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-[#B8B4AD]">
              Have an internship, project idea, or opportunity? Send a message directly to my inbox.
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
                    className="mb-1.5 block text-xs font-semibold text-[#E8C98A]"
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
                    className="w-full rounded-xl border border-[#393126] bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#B8B4AD]/50 outline-none transition focus:border-[#D4AF70] focus:ring-2 focus:ring-[#D4AF70]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-[#E8C98A]"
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
                    className="w-full rounded-xl border border-[#393126] bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#B8B4AD]/50 outline-none transition focus:border-[#D4AF70] focus:ring-2 focus:ring-[#D4AF70]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-[#E8C98A]"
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
                  className="w-full rounded-xl border border-[#393126] bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#B8B4AD]/50 outline-none transition focus:border-[#D4AF70] focus:ring-2 focus:ring-[#D4AF70]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-[#E8C98A]"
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
                  className="w-full resize-none rounded-xl border border-[#393126] bg-[#141414] px-4 py-3 text-sm text-[#F5F1E8] placeholder:text-[#B8B4AD]/50 outline-none transition focus:border-[#D4AF70] focus:ring-2 focus:ring-[#D4AF70]/20"
                />
              </div>

              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs font-medium text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>
                    {submitState.message}{' '}
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-semibold underline hover:text-red-200"
                    >
                      {personalInfo.email}
                    </a>
                  </span>
                </div>
              )}

              <button
                type="submit"
                disabled={submitState.status === 'submitting'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D4AF70] to-[#E8C98A] px-7 py-3 text-sm font-bold text-[#0B0B0B] transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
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
      </div>
    </section>
  );
}
