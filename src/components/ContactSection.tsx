import { type FormEvent, useEffect, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const t = COPY[lang];

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [place, setPlace] = useState('');
  const [needIndex, setNeedIndex] = useState(0);
  const [note, setNote] = useState('');
  const [error, setError] = useState<'name' | 'phone' | 'place' | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const formHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function handleCopyPhone() {
    try {
      await navigator.clipboard.writeText(BUSINESS.phoneDisplay);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = BUSINESS.phoneDisplay;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        setCopied(document.execCommand('copy'));
      } finally {
        textarea.remove();
      }
    }
  }

  function showRequest(showSummary: boolean) {
    setSubmitted(showSummary);
    formHeading.current?.focus({ preventScroll: true });
    formHeading.current?.scrollIntoView({ block: 'start' });
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validPhone = /^(?:\+?91|0)?\d{10}$/.test(phone.replace(/[\s()-]/g, ''));
    const invalid = !name.trim() ? 'name' : !validPhone ? 'phone' : !place.trim() ? 'place' : null;
    setError(invalid);
    if (invalid) {
      document.getElementById(`cb-${invalid}`)?.focus();
      return;
    }
    showRequest(true);
  }

  const fields = [
    {
      id: 'name', label: t.fieldName, value: name, set: setName,
      hint: t.fieldNamePlaceholder, error: t.formErrorName, autoComplete: 'name',
    },
    {
      id: 'phone', label: t.fieldPhone, value: phone, set: setPhone,
      hint: t.fieldPhonePlaceholder, error: t.formErrorPhone, autoComplete: 'tel',
    },
    {
      id: 'place', label: t.fieldPlace, value: place, set: setPlace,
      hint: t.fieldPlacePlaceholder, error: t.formErrorPlace, autoComplete: 'address-level2',
    },
  ];

  const selectedNeedEn = COPY.en.needs[needIndex] ?? COPY.en.needs[0];
  const callbackWhatsAppMessage = [
    `Hello Steel Garners (Athinhal),`,
    `Please call me back regarding: ${selectedNeedEn}`,
    `- Name: ${name.trim()}`,
    `- Mobile: ${phone.trim()}`,
    `- Place: ${place.trim()}`,
    note.trim() ? `- Details: ${note.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const serviceAreas = lang === 'ml' ? BUSINESS.serviceAreasMl : BUSINESS.serviceAreasEn;

  return (
    <section id="contact" className="bg-canvas py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
            {t.contactEyebrow}
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
            {t.contactTitle}
          </h2>
          <p className="mt-3 text-[17px] sm:text-[18px] text-ink-muted leading-relaxed">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-lg border border-rule-strong bg-surface p-6 sm:p-8 divide-y divide-rule">
              <div className="pb-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-galv border border-rule flex items-center justify-center shrink-0 mt-0.5">
                  <User className="w-5 h-5 text-steel" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink-muted">{t.labelOwner}</p>
                  <p className="text-[22px] font-extrabold text-steel">{BUSINESS.owner}</p>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-rust-tint border border-rust/30 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-5 h-5 text-rust" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <p className="text-[14px] font-semibold text-ink-muted">{t.labelPhone}</p>
                  <a
                    href={BUSINESS.telHref}
                    className="inline-block mt-0.5 text-[24px] sm:text-[26px] font-extrabold text-rust hover:text-rust-dark tabular-nums tracking-tight"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      aria-live="polite"
                      onClick={handleCopyPhone}
                      className="inline-flex items-center gap-1.5 rounded-md border border-rule-strong bg-canvas hover:bg-galv px-3.5 min-h-[40px] text-[14px] font-bold text-steel transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-wa" aria-hidden="true" />
                          <span className="text-wa">{t.copiedNumber}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>{t.copyNumber}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={buildWhatsAppUrl(t.heroWaMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-wa hover:bg-wa-dark px-4 min-h-[40px] text-[14px] font-bold text-white transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-galv border border-rule flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-steel" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink-muted">{t.labelAddress}</p>
                  <p className="mt-0.5 text-[18px] font-bold text-steel leading-snug">
                    {lang === 'ml' ? BUSINESS.addressFullMl : BUSINESS.addressFullEn}
                  </p>
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[15px] font-bold text-rust hover:text-rust-dark underline underline-offset-4"
                  >
                    <span>{t.openMaps}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-md bg-galv border border-rule flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-5 h-5 text-steel" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink-muted">{t.labelHours}</p>
                  <p className="mt-0.5 text-[17px] font-bold text-steel">{t.hoursDetail}</p>
                  <p className="mt-0.5 text-[15px] text-ink-muted">{t.hoursSunday}</p>
                </div>
              </div>

              <div className="pt-5">
                <p className="text-[14px] font-semibold text-ink-muted">{t.labelAreas}</p>
                <p className="mt-1.5 text-[16px] text-steel font-medium leading-relaxed">
                  {serviceAreas.join('  ·  ')}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-rule-strong overflow-hidden bg-galv">
              <iframe
                title="Map showing Steel Garners, Athinhal, Kanhangad, Kerala"
                src={BUSINESS.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="strict-origin"
                sandbox="allow-scripts allow-same-origin"
                className="w-full h-64 sm:h-72 border-0 block"
              />
            </div>
          </div>

          <div className="lg:col-span-6 rounded-lg border border-rule-strong bg-surface p-6 sm:p-8">
            <h3
              ref={formHeading}
              tabIndex={-1}
              className="scroll-mt-[calc(var(--site-header)+3rem)] text-[24px] sm:text-[26px] font-extrabold text-steel leading-snug"
            >
              {t.formTitle}
            </h3>
            <p className="mt-1.5 text-[16px] text-ink-muted">{t.formSub}</p>

            {submitted ? (
              <div className="reveal mt-6 rounded-lg border-2 border-wa bg-wa-tint p-3 sm:p-6 wrap-anywhere">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-7 h-7 text-wa shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h4 className="text-[20px] font-extrabold text-steel">{t.formSuccessTitle}</h4>
                    <p className="mt-1.5 text-[16px] text-ink leading-relaxed">
                      {t.formSuccessDesc}
                    </p>
                  </div>
                </div>

                <dl className="mt-5 bg-surface rounded-md border border-rule p-4 space-y-2 text-[15px] sm:text-[16px] max-sm:[&>div]:flex-col max-sm:[&>div]:gap-0.5 max-sm:[&_dd]:text-left">
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{t.fieldName}:</dt>
                    <dd className="font-bold text-steel text-right">{name.trim()}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{t.fieldPhone}:</dt>
                    <dd className="font-bold text-steel tabular-nums text-right">{phone.trim()}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{t.fieldPlace}:</dt>
                    <dd className="font-bold text-steel text-right">{place.trim()}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-muted">{t.fieldNeed}</dt>
                    <dd className="font-bold text-steel text-right">{t.needs[needIndex]}</dd>
                  </div>
                  {note.trim() && (
                    <div className="pt-2 border-t border-rule">
                      <dt className="text-ink-muted">{t.fieldNote}:</dt>
                      <dd className="font-medium text-steel mt-0.5">{note.trim()}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-5 space-y-3 text-center [&>a]:py-2 max-sm:[&>a]:px-2 max-sm:[&>a]:text-base">
                  <a
                    href={buildWhatsAppUrl(callbackWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[17px] px-5 min-h-[54px] transition-colors"
                  >
                    <WhatsAppIcon className="w-6 h-6 shrink-0" />
                    <span>{t.formSendNowWa}</span>
                  </a>

                  <a
                    href={BUSINESS.telHref}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[17px] px-5 min-h-[52px] transition-colors tabular-nums"
                  >
                    <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{t.heroCallCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => showRequest(false)}
                    className="w-full py-2.5 text-[15px] font-bold text-steel underline underline-offset-4 hover:text-rust"
                  >
                    {t.formReset}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {fields.map((field) => (
                  <div key={field.id}>
                    <label htmlFor={`cb-${field.id}`} className="block text-[16px] font-bold text-steel mb-1.5">
                      {field.label} *
                    </label>
                    <input
                      id={`cb-${field.id}`}
                      type={field.id === 'phone' ? 'tel' : 'text'}
                      autoComplete={field.autoComplete}
                      required
                      maxLength={field.id === 'phone' ? 20 : field.id === 'name' ? 80 : 120}
                      inputMode={field.id === 'phone' ? 'tel' : 'text'}
                      pattern={field.id === 'phone' ? '[+]?[0-9 ()-]{10,20}' : undefined}
                      value={field.value}
                      aria-invalid={error === field.id}
                      aria-describedby={error === field.id ? 'cb-error' : undefined}
                      onChange={(e) => {
                        field.set(e.target.value);
                        if (error === field.id) setError(null);
                      }}
                      placeholder={field.hint}
                      className="w-full min-h-[52px] rounded-md border-2 border-rule-strong bg-surface px-4 text-[17px] text-steel tabular-nums placeholder:text-ink-muted/65 focus:border-steel focus:outline-none aria-invalid:border-rust"
                    />
                    {error === field.id && (
                      <p id="cb-error" role="alert" className="mt-1.5 text-[15px] font-bold text-rust">
                        {field.error}
                      </p>
                    )}
                  </div>
                ))}

                <fieldset>
                  <legend className="block text-[16px] font-bold text-steel mb-2">
                    {t.fieldNeed}
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {t.needs.map((label, idx) => {
                      const active = needIndex === idx;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => setNeedIndex(idx)}
                          aria-pressed={active}
                          className={`min-h-[48px] px-4 py-2.5 rounded-md border-2 text-left text-[15px] sm:text-[16px] font-bold transition-colors ${
                            active
                              ? 'bg-steel text-white border-steel'
                              : 'bg-canvas text-steel border-rule hover:border-rule-strong'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="cb-note" className="block text-[16px] font-bold text-steel mb-1.5">
                    {t.fieldNote}
                  </label>
                  <textarea
                    id="cb-note"
                    rows={3}
                    maxLength={500}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t.fieldNotePlaceholder}
                    className="w-full rounded-md border-2 border-rule-strong bg-surface px-4 py-3 text-[17px] text-steel placeholder:text-ink-muted/65 focus:border-steel focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[18px] px-4 py-2 min-h-[56px] transition-colors"
                >
                  {t.formSubmit}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
