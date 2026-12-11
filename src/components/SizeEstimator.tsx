import { useState } from 'react';
import { Info, Minus, Phone, Plus } from 'lucide-react';
import { BUSINESS, COPY, type Lang, buildWhatsAppUrl } from '../data/business';
import { WhatsAppIcon } from './Icons';

interface SizeEstimatorProps {
  lang: Lang;
}

type EstimatorType = 'standard-gi' | 'heavy-gi' | 'grill' | 'motorized';

const PRESETS = [
  { labelEn: 'Single Shop', labelMl: 'സാധാരണ കട', w: 8, h: 8 },
  { labelEn: 'Wide Shop', labelMl: 'വലിയ കട', w: 10, h: 9 },
  { labelEn: 'Car Garage', labelMl: 'കാർ ഗാരേജ്', w: 10, h: 8 },
  { labelEn: 'Showroom', labelMl: 'ഷോറൂം', w: 12, h: 10 },
  { labelEn: 'Godown', labelMl: 'ഗോഡൗൺ', w: 14, h: 12 },
];

const SHUTTER_TYPE_OPTIONS: Array<{
  id: EstimatorType;
  labelEn: string;
  labelMl: string;
  subEn: string;
  subMl: string;
}> = [
  {
    id: 'standard-gi',
    labelEn: 'Standard GI Shutter',
    labelMl: 'സാധാരണ GI ഷട്ടർ',
    subEn: 'Everyday shops & offices',
    subMl: 'കടകൾക്കും ഓഫീസുകൾക്കും',
  },
  {
    id: 'heavy-gi',
    labelEn: 'Heavy-Duty GI (18G)',
    labelMl: 'ഹെവി-ഡ്യൂട്ടി GI (18G)',
    subEn: 'Extra strength & monsoon life',
    subMl: 'കൂടുതൽ ഉറപ്പും ദീർഘായുസ്സും',
  },
  {
    id: 'grill',
    labelEn: 'Rolling Grill / Perforated',
    labelMl: 'റോളിംഗ് ഗ്രിൽ / പെർഫൊറേറ്റഡ്',
    subEn: 'See-through display & airflow',
    subMl: 'ഉള്ളിലേക്ക് കാണാനും കാറ്റിനും',
  },
  {
    id: 'motorized',
    labelEn: 'Motorized Shutter',
    labelMl: 'മോട്ടോറൈസ്ഡ് ഷട്ടർ',
    subEn: 'Switch / remote + manual chain',
    subMl: 'സ്വിച്ച് / റിമോട്ട് + ചെയിൻ',
  },
];

function clamp(val: number, min: number, max: number) {
  if (Number.isNaN(val)) return min;
  return Math.min(max, Math.max(min, val));
}

export function SizeEstimator({ lang }: SizeEstimatorProps) {
  const [widthInput, setWidthInput] = useState('10');
  const [heightInput, setHeightInput] = useState('8');
  const [qtyInput, setQtyInput] = useState('1');
  const [shutterType, setShutterType] = useState<EstimatorType>('standard-gi');
  const t = COPY[lang];

  const widthFt = clamp(parseFloat(widthInput) || 0, 3, 30);
  const heightFt = clamp(parseFloat(heightInput) || 0, 4, 24);
  const quantity = clamp(Math.round(parseFloat(qtyInput) || 0), 1, 50);

  const singleArea = Math.round(widthFt * heightFt);
  const totalArea = singleArea * quantity;
  const isLargeOpening = widthFt >= 11 || heightFt >= 10 || singleArea >= 105;

  function stepWidth(delta: number) {
    setWidthInput(String(clamp(widthFt + delta, 3, 30)));
  }

  function stepHeight(delta: number) {
    setHeightInput(String(clamp(heightFt + delta, 4, 24)));
  }

  function stepQty(delta: number) {
    setQtyInput(String(clamp(quantity + delta, 1, 50)));
  }

  const selectedTypeObj =
    SHUTTER_TYPE_OPTIONS.find((opt) => opt.id === shutterType) ?? SHUTTER_TYPE_OPTIONS[0];

  const recommendedGaugeEn =
    shutterType === 'grill'
      ? 'Heavy MS Rod Grill / 18G Guide Channel'
      : shutterType === 'heavy-gi' || shutterType === 'motorized' || isLargeOpening
        ? '18-Gauge GI (Heavy Coastal Grade)'
        : '20-Gauge GI (Rust-Resistant Standard)';

  const recommendedGaugeMl =
    shutterType === 'grill'
      ? 'കട്ടിയുള്ള MS റോഡ് ഗ്രിൽ / 18G ചാനൽ'
      : shutterType === 'heavy-gi' || shutterType === 'motorized' || isLargeOpening
        ? '18 ഗേജ് GI (ഹെവി കോസ്റ്റൽ ഗ്രേഡ്)'
        : '20 ഗേജ് GI (തുരുമ്പെടുക്കാത്ത സ്റ്റാൻഡേർഡ്)';

  const recommendedLiftEn =
    shutterType === 'motorized'
      ? 'Electric AC Motor + Manual Chain Backup'
      : isLargeOpening
        ? 'Mechanical Gear Handle or Electric Motor'
        : 'Manual Push-Pull with Tension Springs';

  const recommendedLiftMl =
    shutterType === 'motorized'
      ? 'ഇലക്ട്രിക് മോട്ടോർ + മാനുവൽ ചെയിൻ ബാക്കപ്പ്'
      : isLargeOpening
        ? 'മെക്കാനിക്കൽ ഗിയർ അല്ലെങ്കിൽ ഇലക്ട്രിക് മോട്ടോർ'
        : 'സ്പ്രിംഗ് സഹായത്തോടെ കൈകൊണ്ട് ഉയർത്തുന്നത്';

  const whatsappSummary = [
    `Hello Mujeeb Rahman (Steel Garners, Athinhal),`,
    `Please share today's approximate rate for:`,
    `- Shutter Type: ${selectedTypeObj.labelEn}`,
    `- Size: ${widthFt} ft (W) x ${heightFt} ft (H)`,
    `- Quantity: ${quantity} shutter${quantity > 1 ? 's' : ''}`,
    `- Total Area: ${totalArea} sq. ft.`,
    `- Suggested Steel: ${recommendedGaugeEn}`,
    `- Operation: ${recommendedLiftEn}`,
  ].join('\n');

  return (
    <section id="estimator" className="bg-canvas py-16 sm:py-22 border-b border-rule">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[14px] font-bold tracking-[0.06em] uppercase text-rust">
            {t.estEyebrow}
          </p>
          <h2 className="mt-2 text-[30px] sm:text-[38px] font-extrabold text-steel tracking-tight leading-tight">
            {t.estTitle}
          </h2>
          <p className="mt-3 text-[17px] sm:text-[18px] text-ink-muted leading-relaxed">
            {t.estSubtitle}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Simple Controls */}
          <div className="lg:col-span-7 rounded-lg border border-rule-strong bg-surface p-6 sm:p-8 space-y-7">
            {/* Quick Size Presets */}
            <div>
              <p className="text-[15px] font-bold text-steel">{t.estPresetsLabel}</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {PRESETS.map((preset) => {
                  const active = widthFt === preset.w && heightFt === preset.h;
                  return (
                    <button
                      key={preset.labelEn}
                      type="button"
                      onClick={() => {
                        setWidthInput(String(preset.w));
                        setHeightInput(String(preset.h));
                      }}
                      className={`px-3.5 py-2.5 rounded-md border text-[14px] sm:text-[15px] font-bold transition-colors tabular-nums ${
                        active
                          ? 'bg-rust-tint border-rust text-rust'
                          : 'bg-canvas border-rule-strong text-steel hover:bg-galv'
                      }`}
                    >
                      {lang === 'ml' ? preset.labelMl : preset.labelEn}: {preset.w}×{preset.h}{' '}
                      {t.estFeet}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Big Accessible Dimension Steppers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {/* Width */}
              <div>
                <label
                  htmlFor="shutter-width"
                  className="block text-[15px] font-bold text-steel mb-2"
                >
                  {t.estWidthLabel}
                </label>
                <div className="flex items-center rounded-md border-2 border-rule-strong overflow-hidden bg-surface focus-within:border-steel">
                  <button
                    type="button"
                    aria-label="Decrease width by 1 foot"
                    onClick={() => stepWidth(-1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    id="shutter-width"
                    type="number"
                    inputMode="decimal"
                    min={3}
                    max={30}
                    step={0.5}
                    value={widthInput}
                    onChange={(e) => setWidthInput(e.target.value)}
                    onBlur={() => setWidthInput(String(widthFt))}
                    className="w-full h-13 text-center text-[20px] font-extrabold text-steel tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase width by 1 foot"
                    onClick={() => stepWidth(1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Height */}
              <div>
                <label
                  htmlFor="shutter-height"
                  className="block text-[15px] font-bold text-steel mb-2"
                >
                  {t.estHeightLabel}
                </label>
                <div className="flex items-center rounded-md border-2 border-rule-strong overflow-hidden bg-surface focus-within:border-steel">
                  <button
                    type="button"
                    aria-label="Decrease height by 1 foot"
                    onClick={() => stepHeight(-1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    id="shutter-height"
                    type="number"
                    inputMode="decimal"
                    min={4}
                    max={24}
                    step={0.5}
                    value={heightInput}
                    onChange={(e) => setHeightInput(e.target.value)}
                    onBlur={() => setHeightInput(String(heightFt))}
                    className="w-full h-13 text-center text-[20px] font-extrabold text-steel tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase height by 1 foot"
                    onClick={() => stepHeight(1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label
                  htmlFor="shutter-qty"
                  className="block text-[15px] font-bold text-steel mb-2"
                >
                  {t.estQtyLabel}
                </label>
                <div className="flex items-center rounded-md border-2 border-rule-strong overflow-hidden bg-surface focus-within:border-steel">
                  <button
                    type="button"
                    aria-label="Decrease quantity by 1"
                    onClick={() => stepQty(-1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    id="shutter-qty"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={50}
                    step={1}
                    value={qtyInput}
                    onChange={(e) => setQtyInput(e.target.value)}
                    onBlur={() => setQtyInput(String(quantity))}
                    className="w-full h-13 text-center text-[20px] font-extrabold text-steel tabular-nums focus:outline-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase quantity by 1"
                    onClick={() => stepQty(1)}
                    className="w-12 h-13 flex items-center justify-center bg-galv hover:bg-rule text-steel shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Shutter Type Selection */}
            <div>
              <p className="text-[15px] font-bold text-steel mb-3">{t.estTypeLabel}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SHUTTER_TYPE_OPTIONS.map((option) => {
                  const selected = shutterType === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setShutterType(option.id)}
                      aria-pressed={selected}
                      className={`text-left p-4 rounded-md border-2 transition-colors ${
                        selected
                          ? 'bg-steel text-white border-steel'
                          : 'bg-canvas text-steel border-rule hover:border-rule-strong'
                      }`}
                    >
                      <span className="block text-[16px] font-bold leading-snug">
                        {lang === 'ml' ? option.labelMl : option.labelEn}
                      </span>
                      <span
                        className={`block mt-0.5 text-[14px] ${
                          selected ? 'text-white/80' : 'text-ink-muted'
                        }`}
                      >
                        {lang === 'ml' ? option.subMl : option.subEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {isLargeOpening && (
              <div className="flex items-start gap-3 rounded-md border border-rust/40 bg-rust-tint p-4 text-[15px] text-steel">
                <Info className="w-5 h-5 text-rust shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{t.estWideTip}</p>
              </div>
            )}
          </div>

          {/* Right Printed-Slip Specification Summary */}
          <aside className="lg:col-span-5 rounded-lg border-2 border-steel bg-surface overflow-hidden shadow-xs">
            <div className="bg-steel text-white px-6 py-5 border-b-4 border-rust">
              <p className="text-[13px] font-bold tracking-[0.07em] uppercase text-[#F28C5E]">
                {t.estSlipHeader}
              </p>
              <p className="mt-1 text-[16px] font-semibold text-white/90">{t.estSlipSub}</p>
            </div>

            <div className="p-6">
              <div className="bg-canvas border border-rule rounded-md p-4 flex items-baseline justify-between gap-3">
                <span className="text-[16px] font-bold text-steel">{t.estRowTotalArea}</span>
                <span className="text-[32px] font-extrabold text-steel tabular-nums leading-none">
                  {totalArea}{' '}
                  <span className="text-[16px] font-bold text-ink-muted">{t.estSqFt}</span>
                </span>
              </div>

              <dl className="mt-5 divide-y divide-rule text-[15px] sm:text-[16px]">
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-ink-muted">{t.estRowType}</dt>
                  <dd className="font-bold text-steel text-right">
                    {lang === 'ml' ? selectedTypeObj.labelMl : selectedTypeObj.labelEn}
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-ink-muted">{t.estRowSingleSize}</dt>
                  <dd className="font-bold text-steel tabular-nums text-right">
                    {widthFt} × {heightFt} {t.estFeet} ({singleArea} {t.estSqFt})
                  </dd>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <dt className="text-ink-muted">{t.estRowQty}</dt>
                  <dd className="font-bold text-steel tabular-nums text-right">{quantity}</dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-ink-muted shrink-0">{t.estRowGauge}</dt>
                  <dd className="font-bold text-steel sm:text-right">
                    {lang === 'ml' ? recommendedGaugeMl : recommendedGaugeEn}
                  </dd>
                </div>
                <div className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 sm:gap-4">
                  <dt className="text-ink-muted shrink-0">{t.estRowLift}</dt>
                  <dd className="font-bold text-steel sm:text-right">
                    {lang === 'ml' ? recommendedLiftMl : recommendedLiftEn}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-[14px] sm:text-[15px] text-ink-muted leading-relaxed bg-galv/70 rounded p-3.5 border border-rule">
                {t.estRateNote}
              </p>

              <div className="mt-5 space-y-3">
                <a
                  href={buildWhatsAppUrl(whatsappSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-md bg-wa hover:bg-wa-dark text-white font-bold text-[17px] px-5 min-h-[54px] transition-colors"
                >
                  <WhatsAppIcon className="w-6 h-6 shrink-0" />
                  <span>{t.estSendWa}</span>
                </a>

                <a
                  href={BUSINESS.telHref}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-surface hover:bg-galv text-steel border-2 border-steel font-bold text-[17px] px-5 min-h-[50px] transition-colors tabular-nums"
                >
                  <Phone className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
