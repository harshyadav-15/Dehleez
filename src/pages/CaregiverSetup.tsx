import { useState } from "react";
import {
  Check,
  Copy,
  HeartPulse,
  KeyRound,
  MapPin,
  QrCode,
  Search,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { submitCaregiverProfile } from "@/lib/onboarding";
import {
  BirthdateCalendar,
  NumericKeypad,
  QrScannerFrame,
  SetupShell,
  dietaryModeLabel,
} from "@/components/OnboardingWidgets";
import { useLanguage } from "@/lib/i18n";

const conditionPresets = [
  "Diabetes",
  "High blood pressure",
  "Low sodium",
  "Nut allergy",
  "Lactose intolerance",
  "Gluten sensitivity",
];

export function CaregiverSetup({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: () => Promise<void>;
}) {
  const { t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("1958-04-20");
  const [location, setLocation] = useState("");
  const [pairingPin, setPairingPin] = useState("");
  const [selectedConditions, setSelectedConditions] = useState<string[]>(["Diabetes"]);
  const [conditionSearch, setConditionSearch] = useState("");
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [smartModeEnabled, setSmartModeEnabled] = useState(true);
  const [pin, setPin] = useState("");
  const [pinConfirm, setPinConfirm] = useState("");
  const [walletRupees, setWalletRupees] = useState("5000");
  const [activeField, setActiveField] = useState<"pin" | "confirm" | "wallet">("pin");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [createdCode, setCreatedCode] = useState("");
  const [copied, setCopied] = useState(false);

  function goBack() {
    setError("");
    if (step === 1) onBack();
    else setStep((current) => (current - 1) as 1 | 2 | 3 | 4 | 5);
  }

  function toggleCondition(item: string) {
    setSelectedConditions((prior) =>
      prior.includes(item) ? prior.filter((entry) => entry !== item) : [...prior, item],
    );
  }

  function addSearchCondition() {
    const trimmed = conditionSearch.trim();
    if (!trimmed) return;
    if (!selectedConditions.includes(trimmed)) {
      setSelectedConditions((prior) => [...prior, trimmed]);
    }
    setConditionSearch("");
  }

  function handleKeypadDigit(digit: string) {
    setError("");
    if (activeField === "pin") {
      setPin((current) => (current.length < 6 ? current + digit : current));
    } else if (activeField === "confirm") {
      setPinConfirm((current) => (current.length < 6 ? current + digit : current));
    } else {
      setWalletRupees((current) => {
        const cleaned = current === "0" ? "" : current;
        return cleaned.length < 6 ? cleaned + digit : cleaned;
      });
    }
  }

  function handleKeypadBackspace() {
    setError("");
    if (activeField === "pin") setPin((current) => current.slice(0, -1));
    else if (activeField === "confirm") setPinConfirm((current) => current.slice(0, -1));
    else setWalletRupees((current) => current.slice(0, -1) || "0");
  }

  function handleStepOneNext() {
    if (fullName.trim().length < 2) {
      setError("Please enter the elder’s name (at least 2 characters).");
      return;
    }
    setError("");
    setStep(2);
  }

  async function handleSave(skipWallet = false) {
    if (!/^\d{4,6}$/.test(pin)) {
      setError("Please enter a 4 to 6 digit numeric PIN.");
      return;
    }
    if (pin !== pinConfirm) {
      setError("The two PIN entries do not match.");
      return;
    }
    const rupees = skipWallet ? 0 : Number(walletRupees);
    const walletLimitPaise = Number.isFinite(rupees) && rupees > 0 ? Math.round(rupees * 100) : 0;
    const modeLabel = dietaryModeLabel(selectedConditions, conditionSearch);
    const combinedNotes = [
      smartModeEnabled && selectedConditions.length ? `${modeLabel} enabled` : "",
      dietaryNotes.trim(),
    ]
      .filter(Boolean)
      .join(" · ");

    setSubmitting(true);
    setError("");
    try {
      const result = await submitCaregiverProfile({
        fullName: fullName.trim(),
        dob: dob || undefined,
        locations: location.trim() ? [location.trim()] : [],
        medicalConditions: smartModeEnabled ? selectedConditions : [],
        dietaryNotes: combinedNotes,
        pin,
        walletLimitPaise,
      });
      setCreatedCode(result.linkCode);
      setStep(5);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save caregiver profile.");
    } finally {
      setSubmitting(false);
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(createdCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  const modeName = dietaryModeLabel(selectedConditions, conditionSearch);

  if (step === 1) {
    return (
      <SetupShell stepLabel="Setup - 2 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Users size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.addElderProfile}</h1>
            <p className="dhz-screen-sub">{t.addElderProfileSub}</p>

            <div className="dhz-field-stack">
              <label className="dhz-pill-input-wrap">
                <Users size={17} strokeWidth={1.75} />
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name (e.g., Asha Kulkarni)"
                  aria-label="Elder full name"
                />
              </label>

              <label className="dhz-pill-input-wrap">
                <MapPin size={17} strokeWidth={1.75} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t.chooseAddress}
                  aria-label="Delivery address"
                />
              </label>
            </div>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><ShieldCheck size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.birthdateOfElder}</h2>
            <p className="dhz-screen-sub">{t.birthdateSub}</p>
            <BirthdateCalendar value={dob} onChange={setDob} />
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={handleStepOneNext}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  if (step === 2) {
    const slots = Array.from({ length: 6 }, (_, i) => pairingPin[i] ?? "");
    return (
      <SetupShell stepLabel="Setup - 3 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><KeyRound size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.inputPairingPin}</h1>
            <p className="dhz-screen-sub">{t.inputPairingPinSub}</p>

            <div className="dhz-pin-slots" aria-hidden="true">
              {slots.map((ch, idx) => (
                <span key={idx} className="dhz-pin-slot">{ch}</span>
              ))}
            </div>

            <label className="dhz-pill-input-wrap">
              <KeyRound size={17} strokeWidth={1.75} />
              <input
                value={pairingPin}
                maxLength={6}
                onChange={(e) => setPairingPin(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))}
                placeholder="Optional e.g. AZ14B3"
                aria-label="Pairing pin"
              />
            </label>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><QrCode size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.scanQrCode}</h2>
            <p className="dhz-screen-sub">{t.scanQrCodeSub}</p>
            <QrScannerFrame />
          </section>
        </div>

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => setStep(3)}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={() => setStep(3)}>{t.skipBtn}</button>
        </div>
      </SetupShell>
    );
  }

  if (step === 3) {
    return (
      <SetupShell stepLabel="Setup - 4 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><HeartPulse size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.dietaryTitleCaregiver}</h1>
            <p className="dhz-screen-sub">{t.dietarySub}</p>

            <div className="dhz-inline-search">
              <label className="dhz-pill-input-wrap">
                <Search size={17} strokeWidth={1.75} />
                <input
                  value={conditionSearch}
                  onChange={(e) => setConditionSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSearchCondition();
                    }
                  }}
                  placeholder={t.dietarySub}
                  aria-label="Describe dietary restrictions"
                />
              </label>
              <button type="button" className="dhz-btn-outline-pill" onClick={addSearchCondition}>{t.addBtn}</button>
            </div>

            <div className="dhz-chip-wrap">
              {conditionPresets.map((item) => {
                const active = selectedConditions.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    className={`dhz-sky-pill ${active ? "selected" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleCondition(item)}
                  >
                    <span className={`dhz-stroke-radio ${active ? "selected" : ""}`} />
                    <span>{item}</span>
                  </button>
                );
              })}
              {selectedConditions
                .filter((item) => !conditionPresets.includes(item))
                .map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="dhz-sky-pill selected"
                    aria-pressed
                    onClick={() => toggleCondition(item)}
                  >
                    <span className="dhz-stroke-radio selected" />
                    <span>{item}</span>
                  </button>
                ))}
            </div>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><ShieldCheck size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.enableModePrefix} {modeName}?</h2>
            <p className="dhz-screen-sub">{t.dietarySub}</p>

            <div className="dhz-toggle-pills">
              <button
                type="button"
                className={`dhz-sky-pill ${smartModeEnabled ? "selected" : ""}`}
                aria-pressed={smartModeEnabled}
                onClick={() => setSmartModeEnabled(true)}
              >
                <span className={`dhz-stroke-radio ${smartModeEnabled ? "selected" : ""}`} />
                <span>{t.enabledLabel}</span>
              </button>
              <button
                type="button"
                className={`dhz-sky-pill ${!smartModeEnabled ? "selected" : ""}`}
                aria-pressed={!smartModeEnabled}
                onClick={() => setSmartModeEnabled(false)}
              >
                <span className={`dhz-stroke-radio ${!smartModeEnabled ? "selected" : ""}`} />
                <span>{t.offForNowLabel}</span>
              </button>
            </div>

            <textarea
              className="dhz-textarea"
              rows={3}
              value={dietaryNotes}
              onChange={(e) => setDietaryNotes(e.target.value)}
              placeholder="Extra dietary notes (e.g., avoid added sugar or salted snacks)"
              aria-label="Extra dietary notes"
            />
          </section>
        </div>

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => setStep(4)}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  if (step === 4) {
    return (
      <SetupShell stepLabel="Setup - 5 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><KeyRound size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.setPinTitle}</h1>
            <p className="dhz-screen-sub">{t.setPinSub}</p>

            <div className="dhz-pin-dots" aria-label={`${pin.length} digits entered`}>
              {[0, 1, 2, 3].map((idx) => (
                <span key={idx} className={`dhz-dot ${idx < pin.length ? "filled" : ""}`} />
              ))}
            </div>

            <div className="dhz-field-stack">
              <label className={`dhz-pill-input-wrap ${activeField === "pin" ? "focused" : ""}`}>
                <KeyRound size={17} strokeWidth={1.75} />
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pin}
                  onFocus={() => setActiveField("pin")}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="Enter 4–6 digit PIN"
                  aria-label="Caregiver PIN"
                />
              </label>

              <label className={`dhz-pill-input-wrap ${activeField === "confirm" ? "focused" : ""}`}>
                <Check size={17} strokeWidth={1.75} />
                <input
                  type="password"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinConfirm}
                  onFocus={() => setActiveField("confirm")}
                  onChange={(e) => setPinConfirm(e.target.value.replace(/\D/g, ""))}
                  placeholder="Confirm PIN"
                  aria-label="Confirm PIN"
                />
              </label>
            </div>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Wallet size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.walletTitle}</h2>
            <p className="dhz-screen-sub">{t.walletSub}</p>

            <div
              className={`dhz-wallet-readout ${activeField === "wallet" ? "focused" : ""}`}
              onClick={() => setActiveField("wallet")}
            >
              ₹{Number(walletRupees || 0).toLocaleString("en-IN")}
            </div>

            <label className={`dhz-pill-input-wrap ${activeField === "wallet" ? "focused" : ""}`}>
              <Wallet size={17} strokeWidth={1.75} />
              <input
                type="number"
                min={0}
                step={100}
                value={walletRupees}
                onFocus={() => setActiveField("wallet")}
                onChange={(e) => setWalletRupees(e.target.value)}
                aria-label="Monthly wallet amount in rupees"
              />
            </label>

            <NumericKeypad onDigit={handleKeypadDigit} onBackspace={handleKeypadBackspace} />
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" disabled={submitting} onClick={() => void handleSave(false)}>
            {submitting ? t.savingBtn : t.continueBtn}
          </button>
          <button type="button" className="dhz-btn-ghost" disabled={submitting} onClick={() => void handleSave(true)}>
            {t.skipWalletBtn}
          </button>
        </div>
      </SetupShell>
    );
  }

  return (
    <SetupShell onBack={goBack} wide={false}>
      <div className="dhz-centered-flow">
        <div className="dhz-panel-icon"><Check size={28} strokeWidth={2} /></div>
        <h1 className="dhz-screen-title">{t.allSetTitle}</h1>
        <p className="dhz-screen-sub">{t.allSetCaregiverSub}</p>

        <div className="dhz-code-card">
          <code className="dhz-code-display">{createdCode}</code>
          <button type="button" className="dhz-btn-outline-pill" onClick={() => void copyCode()}>
            {copied ? <><Check size={16} strokeWidth={1.9} /> {t.copiedBtn}</> : <><Copy size={16} strokeWidth={1.9} /> {t.copyBtn}</>}
          </button>
        </div>

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => void onComplete()}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </div>
    </SetupShell>
  );
}
