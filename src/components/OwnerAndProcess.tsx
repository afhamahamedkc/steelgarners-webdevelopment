import { CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS, COPY, type Lang } from '../data/business';

interface OwnerAndProcessProps {
  lang: Lang;
}

export function OwnerAndProcess({ lang }: OwnerAndProcessProps) {
  const t = COPY[lang];

  return (
    <section className="bg-surface py-16 sm:py-22 border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Owner Assurance Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] max-w-md mx-auto lg:max-w-none overflow-hidden rounded-lg border border-rule-strong bg-galv">
              <img
                src="./images/fitting-technician.jpg"
                alt="Technician checking vertical alignment of a galvanized rolling shutter guide channel with a spirit level"
                loading="lazy"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
              {t.ownerEyebrow}
            </p>
            <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
              {t.ownerTitle}
            </h2>

            <blockquote className="mt-5 border-l-4 border-rust bg-canvas px-5 sm:px-6 py-5 rounded-r-md">
              <p className="text-[17px] sm:text-[19px] text-steel leading-[1.65] font-medium">
                {t.ownerQuote}
              </p>
              <footer className="mt-4 pt-3 border-t border-rule">
                <p className="text-[18px] font-extrabold text-steel">{BUSINESS.owner}</p>
                <p className="text-[15px] text-ink-muted">{t.ownerRole}</p>
              </footer>
            </blockquote>

            <ul className="mt-6 space-y-3">
              {t.ownerPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[16px] sm:text-[17px] text-ink">
                  <CheckCircle2
                    className="w-6 h-6 text-wa shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-rust hover:bg-rust-dark text-white font-bold text-[17px] px-6 min-h-[54px] transition-colors tabular-nums"
              >
                <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>
                  {t.ownerCallCta} · {BUSINESS.phoneShort}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Simple 3-Step Ordering Timeline */}
        <div className="mt-16 pt-14 border-t border-rule">
          <h3 className="text-[24px] sm:text-[28px] font-extrabold text-steel tracking-tight">
            {t.processHeading}
          </h3>

          <ol className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {t.steps.map((step) => (
              <li
                key={step.num}
                className="border-t-2 border-steel pt-5 bg-canvas/60 md:bg-transparent p-5 md:p-0 md:pt-5 rounded-md md:rounded-none"
              >
                <span className="inline-block text-[15px] font-extrabold tracking-[0.08em] text-rust tabular-nums">
                  {lang === 'ml' ? `ഘട്ടം ${step.num}` : `STEP ${step.num}`}
                </span>
                <h4 className="mt-1.5 text-[20px] font-extrabold text-steel leading-snug">
                  {step.title}
                </h4>
                <p className="mt-2 text-[16px] sm:text-[17px] text-ink-muted leading-relaxed">
                  {step.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
