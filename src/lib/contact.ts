import { SITE } from '../data/site';

/**
 * Template params sent to EmailJS. The keys must match the variables used in the
 * EmailJS template (template_s188s8l): {{user_name}}, {{user_email}},
 * {{project_type}} and {{message}}.
 */
export interface ContactParams {
  user_name: string;
  user_email: string;
  project_type: string;
  message: string;
  [key: string]: string;
}

/** Name of the hidden honeypot field. Real visitors never see or fill it. */
export const HONEYPOT_FIELD = 'company_website';

/** How long to wait for EmailJS before showing the email fallback. */
export const SEND_TIMEOUT_MS = 15_000;

export const readContactForm = (form: HTMLFormElement, projectType: string): ContactParams => {
  const data = new FormData(form);
  const value = (key: string) => (data.get(key)?.toString() ?? '').trim();
  return {
    user_name: value('user_name'),
    user_email: value('user_email'),
    project_type: projectType,
    message: value('message'),
  };
};

/** True when the honeypot field has a value, i.e. the form was filled by a bot. */
export const isSpam = (form: HTMLFormElement) =>
  (new FormData(form).get(HONEYPOT_FIELD)?.toString() ?? '').trim() !== '';

/** A mailto: link with the visitor's message pre-filled, for the failure fallback. */
export const mailtoFor = (p: ContactParams) => {
  const subject = `Project inquiry from ${p.user_name || 'website visitor'}${p.project_type ? ` (${p.project_type})` : ''}`;
  const body = `${p.message}\n\n---\nFrom: ${p.user_name}\nEmail: ${p.user_email}${
    p.project_type ? `\nProject type: ${p.project_type}` : ''
  }`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export class SendTimeoutError extends Error {
  constructor() {
    super(`EmailJS did not respond within ${SEND_TIMEOUT_MS / 1000}s`);
    this.name = 'SendTimeoutError';
  }
}

/** Resolves with the send result, or rejects with SendTimeoutError after `ms`. */
export const withTimeout = <T,>(promise: Promise<T>, ms = SEND_TIMEOUT_MS): Promise<T> =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new SendTimeoutError()), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
