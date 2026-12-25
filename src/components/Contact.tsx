import { useMemo, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  Sparkles,
  User,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { z } from 'zod';
import { Github, Linkedin } from './icons/CustomSocials';
import SectionHeader from './SectionHeader';
import { CV_URL, EMAIL } from '@/utils/data';
import type { ContactForm } from '@/types';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation();

  const recruiterMailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
    'Software Engineer Opportunity - Duong Nguyen',
  )}`;

  const copyEmail = () => {
    void navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const schema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, t('errors.nameRequired')).max(64, t('errors.nameTooLong')),
        email: z.string().email(t('errors.emailInvalid')),
        message: z
          .string()
          .min(10, t('errors.messageShort'))
          .max(1000, t('errors.messageLong')),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactForm>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: ContactForm) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log('Contact form payload:', data);
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  const contactInfo = [
    { icon: Mail, label: t('contact.directEmail'), value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: MapPin, label: t('contact.location'), value: t('contact.locationVal'), href: undefined },
    { icon: Phone, label: t('contact.phone'), value: '0356 309 561', href: 'tel:+84356309561' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/DuongGB', label: 'GitHub' },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/d%C6%B0%C6%A1ng-nguy%E1%BB%85n-7528a736a/',
      label: 'LinkedIn',
    },
    { icon: Mail, href: `mailto:${EMAIL}`, label: 'Email' },
  ];

  return (
    <section
      id="contact"
      className="relative bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge={t('contact.badge')}
          title={t('contact.title')}
          titleAccent={t('contact.titleAccent')}
          description={t('contact.description')}
        />

        <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left Column: Direct Outreach & Channels (5 cols) */}
          <div className="space-y-5 lg:col-span-5">
            {/* Fast-Track Card */}
            <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-3.5">
                <div className="flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t('contact.fastTrack')}</span>
                </div>
                <span className="font-mono-tech text-[10.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                  {t('contact.availableNow')}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                  {t('contact.readyForInterview')}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {t('contact.interviewSub')}
                </p>
              </div>

              {/* Copyable Email Strip */}
              <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2">
                <div className="flex min-w-0 items-center gap-2 pl-1.5">
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="truncate font-mono-tech text-xs font-medium text-[var(--ink-primary)]">
                    {EMAIL}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex min-h-[44px] sm:min-h-[34px] shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--border-strong)] active:scale-95"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">
                        {t('contact.copied')}
                      </span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t('contact.copy')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={recruiterMailto}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-4 text-xs font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.97]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{t('contact.sendEmail')}</span>
                </a>
                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-xs font-semibold text-[var(--ink-primary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-[0.97]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t('contact.downloadCv')}</span>
                </a>
              </div>
            </div>

            {/* Direct Info */}
            <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5 space-y-2">
              {contactInfo.map((info) => {
                const content = (
                  <>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <info.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        {info.label}
                      </p>
                      <p className="truncate text-xs font-semibold text-[var(--ink-primary)]">
                        {info.value}
                      </p>
                    </div>
                  </>
                );
                return info.href ? (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex min-h-[44px] items-center gap-3.5 rounded-xl px-2 py-1.5 transition hover:bg-[var(--bg-surface)]"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={info.label}
                    className="flex min-h-[44px] items-center gap-3.5 rounded-xl px-2 py-1.5"
                  >
                    {content}
                  </div>
                );
              })}
            </div>

            {/* Social Row */}
            <div className="grid grid-cols-3 gap-2.5">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold text-[var(--ink-secondary)] transition hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] active:scale-95"
                >
                  <item.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                  {t('contact.success')}
                </h3>
                <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t('contact.successMsg')}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
                    {t('contact.sendMessage')}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                    {t('contact.fillDetails')}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
                    >
                      {t('contact.yourName')}
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                      <input
                        id="contact-name"
                        type="text"
                        placeholder={t('contact.placeholderName')}
                        aria-invalid={Boolean(errors.name)}
                        {...register('name')}
                        className={`min-h-[44px] w-full rounded-xl border bg-[var(--bg-surface)] pl-10 pr-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] ${
                          errors.name
                            ? 'border-red-500'
                            : 'border-[var(--border-hairline)] focus:border-[var(--accent)]'
                        }`}
                      />
                    </div>
                    {errors.name && (
                      <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
                    >
                      {t('contact.yourEmail')}
                    </label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]" />
                      <input
                        id="contact-email"
                        type="email"
                        placeholder={t('contact.placeholderEmail')}
                        aria-invalid={Boolean(errors.email)}
                        {...register('email')}
                        className={`min-h-[44px] w-full rounded-xl border bg-[var(--bg-surface)] pl-10 pr-4 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] ${
                          errors.email
                            ? 'border-red-500'
                            : 'border-[var(--border-hairline)] focus:border-[var(--accent)]'
                        }`}
                      />
                    </div>
                    {errors.email && (
                      <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-tech text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-secondary)]"
                  >
                    {t('contact.messageDetails')}
                  </label>
                  <div className="relative">
                    <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-[var(--ink-muted)]" />
                    <textarea
                      id="contact-message"
                      rows={4}
                      placeholder={t('contact.placeholderMessage')}
                      aria-invalid={Boolean(errors.message)}
                      {...register('message')}
                      className={`w-full resize-none rounded-xl border bg-[var(--bg-surface)] pl-10 pr-4 py-3 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-soft)] ${
                        errors.message
                          ? 'border-red-500'
                          : 'border-[var(--border-hairline)] focus:border-[var(--accent)]'
                      }`}
                    />
                  </div>
                  {errors.message && (
                    <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-on)] transition hover:bg-[var(--accent-hover)] active:scale-[0.98] disabled:opacity-50"
                >
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>{isSubmitting ? t('contact.sending') : t('contact.send')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
