import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LuMail,
  LuCopy,
  LuCheck,
  LuLinkedin,
  LuMapPin,
  LuClock,
  LuSend,
  LuLoaderCircle,
  LuCircleCheck,
  LuCircleAlert,
  LuCalendarClock,
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import {
  HONEYPOT_FIELD,
  isSpam,
  mailtoFor,
  readContactForm,
  withTimeout,
  type ContactParams,
} from '../../lib/contact';
import { SITE } from '../../data/site';
import { Reveal, SectionLabel } from './Reveal';
import { SocialLinks } from './SocialLinks';

// EmailJS IDs are public by design and can be overridden with VITE_EMAILJS_* env vars.
// The template params user_name, user_email, project_type and message must match the template.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_7zjgmmg';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_s188s8l';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'k4fRrwGq2tKDX2ZC5';

const PROJECT_TYPES = ['Web app', 'Mobile app', 'Landing page', 'Performance audit', 'Something else'] as const;
const MESSAGE_MAX = 1000;
const MESSAGE_WARN_AT = 900;

type Status = 'idle' | 'sending' | 'sent' | 'error';

const INPUT =
  'w-full min-h-12 rounded-lg border border-line-strong bg-ink px-4 py-3 text-fg placeholder:text-subtle transition-colors hover:border-fg/25 focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/40 disabled:opacity-50';
const LABEL = 'mb-2 block text-sm font-medium text-fg';

export const ContactSection: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inFlight = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [lastParams, setLastParams] = useState<ContactParams | null>(null);
  const [projectType, setProjectType] = useState('');
  const [messageLength, setMessageLength] = useState(0);
  const [copied, setCopied] = useState(false);
  const sending = status === 'sending';

  useEffect(() => {
    if (status === 'sent') {
      successRef.current?.focus();
    }
  }, [status]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE.email}`;
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form || inFlight.current) return;

    // Read the values before the fields are disabled: disabled fields drop out of FormData.
    const params = readContactForm(form, projectType);
    setLastParams(params);

    // Honeypot filled: almost certainly a bot. Show success and send nothing.
    if (isSpam(form)) {
      setStatus('sent');
      return;
    }

    inFlight.current = true;
    setStatus('sending');
    try {
      // Load EmailJS on demand so it stays out of the initial homepage bundle.
      const { default: emailjs } = await import('@emailjs/browser');
      await withTimeout(emailjs.send(SERVICE_ID, TEMPLATE_ID, params, { publicKey: PUBLIC_KEY }));
      setStatus('sent');
      form.reset();
      setProjectType('');
      setMessageLength(0);
    } catch (error) {
      // Keep everything the visitor typed; the fallback offers email and WhatsApp.
      console.error('Contact form: EmailJS send failed', error);
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 sm:py-12 sm:gap-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
        {/* Left: pitch and direct channels */}
        <Reveal className="flex flex-col lg:col-span-5">
          <SectionLabel>Contact</SectionLabel>
          <h2 id="contact-title" className="mt-5 text-3xl font-semibold tracking-[-0.025em] text-fg sm:text-4xl">
            Tell me about your project
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            A few lines on what you're building and when you need it is enough. I'll reply with questions or a next
            step.
          </p>

          <p className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-inset ring-emerald-400/25 light:bg-emerald-50 light:text-emerald-800 light:ring-emerald-700/25">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for new projects
          </p>

          <ul className="mt-8 space-y-3">
            <li>
              <button
                type="button"
                onClick={copyEmail}
                aria-label={`Copy email address ${SITE.email}`}
                className="group flex w-full items-center gap-3 rounded-xl bg-ink-raised p-3 text-left ring-1 ring-inset ring-line transition-colors hover:ring-accent/40"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/15 text-accent">
                  <LuMail className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-subtle">Email</span>
                  <span className="block truncate text-sm font-medium text-fg">{SITE.email}</span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-muted group-hover:text-fg" aria-live="polite">
                  {copied ? (
                    <>
                      <LuCheck className="h-4 w-4 text-emerald-400 light:text-emerald-700" aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <LuCopy className="h-4 w-4" aria-hidden="true" /> Copy
                    </>
                  )}
                </span>
              </button>
            </li>
            <li>
              <a
                href={SITE.bookCallUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-3 rounded-xl bg-ink-raised p-3 ring-1 ring-inset ring-line transition-colors hover:ring-accent/50"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent-soft">
                  <LuCalendarClock className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-fg">Book a call</span>
                  <span className="block text-xs text-subtle">30 minutes, pick a time that suits you</span>
                </span>
                <span aria-hidden="true" className="text-muted">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li className="grid grid-cols-2 gap-3">
              <a
                href={SITE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-2.5 rounded-xl bg-ink-raised p-3 ring-1 ring-inset ring-line transition-colors hover:ring-emerald-400/40"
              >
                <FaWhatsapp className="h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span className="text-sm font-medium text-fg">WhatsApp</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a
                href={SITE.linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center gap-2.5 rounded-xl bg-ink-raised p-3 ring-1 ring-inset ring-line transition-colors hover:ring-sky-400/40"
              >
                <LuLinkedin className="h-5 w-5 shrink-0 text-sky-400 light:text-sky-700" aria-hidden="true" />
                <span className="text-sm font-medium text-fg">LinkedIn</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>

          <SocialLinks className="mt-6" />

          <dl className="mt-6 space-y-2 text-sm text-muted">
            <div className="flex items-center gap-2">
              <LuMapPin className="h-4 w-4 text-subtle" aria-hidden="true" />
              <dt className="sr-only">Location</dt>
              <dd>Remote · {SITE.location}</dd>
            </div>
            <div className="flex items-center gap-2">
              <LuClock className="h-4 w-4 text-subtle" aria-hidden="true" />
              <dt className="sr-only">Time zone</dt>
              <dd>IST (UTC+5:30)</dd>
            </div>
          </dl>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.05} className="lg:col-span-7">
          <div className="rounded-2xl bg-ink-raised p-6 ring-1 ring-inset ring-line sm:p-8">
            {status === 'sent' ? (
              <div
                ref={successRef}
                tabIndex={-1}
                className="flex flex-col items-center py-12 text-center focus:outline-none"
                role="status"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-400/10">
                  <LuCircleCheck className="h-7 w-7 text-emerald-400 light:text-emerald-700" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-xl font-semibold text-fg">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-muted">
                  Thanks for getting in touch. I'll reply to the email address you gave.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-accent-soft hover:text-fg"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="relative space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className={LABEL}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="user_name"
                      required
                      autoComplete="name"
                      placeholder="Jane Doe"
                      disabled={sending}
                      className={INPUT}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={LABEL}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="user_email"
                      required
                      autoComplete="email"
                      placeholder="jane@company.com"
                      disabled={sending}
                      className={INPUT}
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className={LABEL}>
                    What do you need? <span className="font-normal text-subtle">(optional, pick one)</span>
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => {
                      const active = projectType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={active}
                          disabled={sending}
                          onClick={() => setProjectType(active ? '' : type)}
                          className={`min-h-11 rounded-full px-4 text-sm font-medium ring-1 ring-inset transition-colors ${
                            active
                              ? 'bg-accent text-on-accent ring-accent'
                              : 'text-muted ring-line-strong hover:text-fg hover:ring-accent/50'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="contact-message" className={LABEL}>
                      Project details
                    </label>
                    <span id="contact-message-count" className="text-xs tabular-nums text-subtle">
                      {messageLength}/{MESSAGE_MAX}
                    </span>
                    <span className="sr-only" aria-live="polite">
                      {messageLength >= MESSAGE_WARN_AT
                        ? `${MESSAGE_MAX - messageLength} characters remaining`
                        : ''}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={MESSAGE_MAX}
                    aria-describedby="contact-message-count"
                    placeholder="What you're building, your timeline, and where you need help."
                    disabled={sending}
                    onChange={(e) => setMessageLength(e.target.value.length)}
                    className={`${INPUT} resize-none`}
                  />
                </div>

                {/* Honeypot: hidden from people and screen readers; bots that fill every field trip it. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input id="contact-website" type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
                </div>

                {status === 'error' && lastParams && (
                  <div
                    role="alert"
                    className="rounded-lg bg-rose-400/10 p-4 text-sm text-rose-100 ring-1 ring-inset ring-rose-400/25 light:bg-rose-50 light:text-rose-900 light:ring-rose-700/25"
                  >
                    <p className="flex items-start gap-2.5 font-medium">
                      <LuCircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-300 light:text-rose-700" aria-hidden="true" />
                      That didn't send. Please email me instead.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2 pl-6">
                      <a
                        href={mailtoFor(lastParams)}
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-fg px-4 font-semibold text-ink transition-colors hover:bg-fg/85"
                      >
                        <LuMail className="h-4 w-4" aria-hidden="true" /> Email me your message
                      </a>
                      <a
                        href={SITE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-semibold text-fg ring-1 ring-inset ring-line-strong transition-colors hover:ring-emerald-400/50"
                      >
                        <FaWhatsapp className="h-4 w-4 text-[#25D366]" aria-hidden="true" /> WhatsApp
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Ink text on the accent: 4.9:1 contrast. */}
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent font-semibold text-on-accent transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? (
                    <>
                      <LuLoaderCircle className="h-4 w-4 motion-safe:animate-spin" aria-hidden="true" /> Sending...
                    </>
                  ) : (
                    <>
                      Send message <LuSend className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs leading-relaxed text-subtle">
                  By sending this message, you agree to the{' '}
                  <Link
                    to="/privacy"
                    className="font-medium text-muted underline underline-offset-2 transition-colors hover:text-fg"
                  >
                    Privacy Policy
                  </Link>
                  . Inquiries are delivered via EmailJS and used only to reply.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
};
