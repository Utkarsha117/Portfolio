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
import Reveal from '../components/Reveal';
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
      className="scroll-mt-20 border-t border-[#34435A] bg-[#172235] py-20 sm:py-28"
      aria-label="Contact"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SlideHeader
            badge="07 · Contact"
            title="Let's Build Something"
            highlightWord="Together."
            subtitle={contactData.description}
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5">
            <div className="divide-y divide-[#34435A] rounded-xl border border-[#34435A] bg-[#1C2A40] px-6">
              <div className="flex items-center justify-between gap-3 py-5">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#718BAF]">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-1 block truncate text-sm font-medium text-[#F1F4F8] transition-colors hover:text-[#A7BCE0]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#34435A] bg-[#172235] px-3 py-1.5 text-[11px] font-medium text-[#B8C2D1] transition-colors hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#A7BCE0]" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#718BAF]">
                  Phone
                </p>
                <a
                  href={personalInfo.phoneHref}
                  className="mt-1 block text-sm font-medium text-[#F1F4F8] transition-colors hover:text-[#A7BCE0]"
                >
                  {personalInfo.phone}
                </a>
              </div>

              <div className="py-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#718BAF]">
                  Location
                </p>
                <p className="mt-1 text-sm font-medium text-[#F1F4F8]">
                  {personalInfo.location}
                </p>
              </div>

              <div className="py-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#718BAF]">
                  Languages
                </p>
                <p className="mt-1 text-sm font-medium text-[#F1F4F8]">
                  {languagesData.join(' · ')}
                </p>
              </div>

              <div className="py-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#718BAF]">
                  Profiles
                </p>
                <div className="mt-3 flex items-center gap-3">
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
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#34435A] bg-[#172235] text-[#B8C2D1] transition-colors hover:border-[#A7BCE0] hover:text-[#F1F4F8]"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Working Web3Forms Contact Form */}
          <Reveal delay={100} className="lg:col-span-7">
            <SectionCard hoverable={false} className="sm:p-8">
              <h3 className="font-heading text-xl font-semibold text-[#F1F4F8]">
                Send a Message
              </h3>
              <p className="mt-1 text-xs text-[#B8C2D1]">
                Reach out regarding internships, software engineering roles, or project collaborations.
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
                      className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1]"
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
                      className="w-full rounded-lg border border-[#34435A] bg-[#101827] px-4 py-3 text-sm text-[#F1F4F8] placeholder:text-[#718BAF] outline-none transition focus:border-[#A7BCE0]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1]"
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
                      className="w-full rounded-lg border border-[#34435A] bg-[#101827] px-4 py-3 text-sm text-[#F1F4F8] placeholder:text-[#718BAF] outline-none transition focus:border-[#A7BCE0]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1]"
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
                    className="w-full rounded-lg border border-[#34435A] bg-[#101827] px-4 py-3 text-sm text-[#F1F4F8] placeholder:text-[#718BAF] outline-none transition focus:border-[#A7BCE0]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-[#B8C2D1]"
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
                    className="w-full resize-none rounded-lg border border-[#34435A] bg-[#101827] px-4 py-3 text-sm text-[#F1F4F8] placeholder:text-[#718BAF] outline-none transition focus:border-[#A7BCE0]"
                  />
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-lg border border-[#A7BCE0]/50 bg-[#101827] px-4 py-3 text-xs text-[#F1F4F8]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A7BCE0]" />
                    <span>{submitState.message}</span>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-lg border border-rose-400/40 bg-[#101827] px-4 py-3 text-xs text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                    <span>
                      {submitState.message}{' '}
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="font-medium underline hover:text-white"
                      >
                        {personalInfo.email}
                      </a>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#A7BCE0] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#101827] transition-colors hover:bg-[#F1F4F8] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SectionCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
