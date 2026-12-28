import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Delete, Globe } from "lucide-react";
import { languageOptions, useLanguage, type SupportedLanguage } from "@/lib/i18n";

export type OnboardingDraftMeta = {
  language: string;
  ageRange: string;
};

const draftMetaKey = "dehleez:onboarding-meta:v1";

export function readDraftMeta(): OnboardingDraftMeta {
  try {
    const raw = sessionStorage.getItem(draftMetaKey);
    if (!raw) return { language: "English", ageRange: "Adults (18-55)" };
    return JSON.parse(raw) as OnboardingDraftMeta;
  } catch {
    return { language: "English", ageRange: "Adults (18-55)" };
  }
}

export function saveDraftMeta(partial: Partial<OnboardingDraftMeta>) {
  try {
    const next = { ...readDraftMeta(), ...partial };
    sessionStorage.setItem(draftMetaKey, JSON.stringify(next));
  } catch {
    // Ignore storage restrictions.
  }
}

export function dietaryModeLabel(conditions: string[], rawSearch = ""): string {
  const joined = `${conditions.join(" ")} ${rawSearch}`.toLowerCase();
  if (joined.includes("diabet") || joined.includes("sugar")) return "Low Sugar Mode";
  if (joined.includes("blood pressure") || joined.includes("sodium") || joined.includes("salt")) {
    return "Low Sodium Mode";
  }
  if (joined.includes("nut") || joined.includes("peanut")) return "Nut-Free Mode";
  if (joined.includes("lactose") || joined.includes("dairy")) return "Dairy-Free Mode";
  if (joined.includes("gluten")) return "Gluten-Free Mode";
  return "Smart Dietary Mode";
}

export function SetupShell({
  stepLabel,
  onBack,
  showBack = true,
  wide = true,
  children,
}: {
  stepLabel?: string;
  onBack?: () => void;
  showBack?: boolean;
  wide?: boolean;
  children: ReactNode;
}) {
  const { language, setLanguage } = useLanguage();

  return (
    <main className="dhz-warm-stage">
      <div className={`dhz-surface ${wide ? "dhz-surface-wide" : "dhz-surface-narrow"}`}>
        <header className="dhz-setup-header">
          <div className="dhz-setup-header-inner">
            {showBack && onBack ? (
              <button type="button" className="dhz-brand-back" onClick={onBack}>
                <ChevronLeft size={20} strokeWidth={2.2} />
                <span>Dehleez</span>
              </button>
            ) : (
              <span className="dhz-brand-back dhz-brand-static">Dehleez</span>
            )}
            <div className="dhz-header-right">
              <label className="dhz-header-lang" aria-label="Change language">
                <Globe size={15} strokeWidth={1.8} />
                <select
                  value={language}
                  onChange={(event) => {
                    const next = event.target.value as SupportedLanguage;
                    setLanguage(next);
                    saveDraftMeta({ language: next });
                  }}
                >
                  {languageOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>{opt.nativeLabel}</option>
                  ))}
                </select>
              </label>
              {stepLabel ? <span className="dhz-step-label">{stepLabel}</span> : null}
            </div>
          </div>
          <div className="dhz-header-rule" />
        </header>
        <div className="dhz-surface-body">{children}</div>
      </div>
    </main>
  );
}

const monthNames = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const dayLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

export function BirthdateCalendar({
  value,
  onChange,
}: {
  value: string;
  onChange: (isoDate: string) => void;
}) {
  const initial = value ? new Date(`${value}T00:00:00`) : new Date(1965, 3, 20);
  const [viewYear, setViewYear] = useState(Number.isNaN(initial.getTime()) ? 1965 : initial.getFullYear());
  const [viewMonth, setViewMonth] = useState(Number.isNaN(initial.getTime()) ? 3 : initial.getMonth());

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  }

  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  }

  function selectDay(day: number) {
    const mm = String(viewMonth + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    onChange(`${viewYear}-${mm}-${dd}`);
  }

  const years = Array.from({ length: 100 }, (_, i) => 2025 - i);

  return (
    <div className="dhz-calendar">
      <div className="dhz-cal-top">
        <div className="dhz-cal-month">
          <span>{monthNames[viewMonth]}</span>
          <select
            aria-label="Birth year"
            value={viewYear}
            onChange={(event) => setViewYear(Number(event.target.value))}
          >
            {years.map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
        <div className="dhz-cal-nav">
          <button type="button" onClick={prevMonth} aria-label="Previous month">
            <ChevronLeft size={18} strokeWidth={1.9} />
          </button>
          <button type="button" onClick={nextMonth} aria-label="Next month">
            <ChevronRight size={18} strokeWidth={1.9} />
          </button>
        </div>
      </div>

      <div className="dhz-cal-grid dhz-cal-weekdays">
        {dayLabels.map((label) => <span key={label}>{label}</span>)}
      </div>

      <div className="dhz-cal-grid">
        {cells.map((day, idx) => {
          if (day === null) return <span key={`empty-${idx}`} />;
          const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const selected = value === iso;
          return (
            <button
              key={iso}
              type="button"
              className={`dhz-cal-day ${selected ? "selected" : ""}`}
              aria-pressed={selected}
              onClick={() => selectDay(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function NumericKeypad({
  onDigit,
  onBackspace,
}: {
  onDigit: (digit: string) => void;
  onBackspace: () => void;
}) {
  const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
  return (
    <div className="dhz-keypad" aria-label="Numeric keypad">
      {digits.map((digit) => (
        <button key={digit} type="button" className="dhz-key" onClick={() => onDigit(digit)}>
          {digit}
        </button>
      ))}
      <span aria-hidden="true" />
      <button type="button" className="dhz-key" onClick={() => onDigit("0")}>0</button>
      <button type="button" className="dhz-key dhz-key-ghost" onClick={onBackspace} aria-label="Delete digit">
        <Delete size={20} strokeWidth={1.8} />
      </button>
    </div>
  );
}

export function QrCodeGraphic({ seed }: { seed: string }) {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const size = 15;
  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const inTopLeft = x < 5 && y < 5;
      const inTopRight = x >= size - 5 && y < 5;
      const inBottomLeft = x < 5 && y >= size - 5;
      if (inTopLeft || inTopRight || inBottomLeft) {
        const lx = inTopRight ? x - (size - 5) : x;
        const ly = inBottomLeft ? y - (size - 5) : y;
        const border = lx === 0 || lx === 4 || ly === 0 || ly === 4;
        const center = lx === 2 && ly === 2;
        if (border || center) cells.push({ x, y });
      } else {
        const bit = ((hash >>> ((x * 7 + y * 13) % 24)) ^ (x * 3 + y * 5)) & 1;
        if (bit === 1) cells.push({ x, y });
      }
    }
  }

  return (
    <div className="dhz-qr-box" aria-label={`Pairing QR code for ${seed}`}>
      <svg className="dhz-qr-svg" viewBox="0 0 150 150" width="144" height="144">
        <rect width="150" height="150" fill="#FFFFFF" />
        {cells.map((cell) => (
          <rect key={`${cell.x}-${cell.y}`} x={cell.x * 10} y={cell.y * 10} width="9.2" height="9.2" rx="1" fill="#181818" />
        ))}
      </svg>
    </div>
  );
}

export function QrScannerFrame() {
  return (
    <div className="dhz-qr-scanner" aria-label="QR code viewfinder">
      <span className="dhz-corner tl" />
      <span className="dhz-corner tr" />
      <span className="dhz-corner bl" />
      <span className="dhz-corner br" />
      <span className="dhz-scanner-caption">Align QR code inside frame</span>
    </div>
  );
}
