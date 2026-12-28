import { useState } from "react";
import { Check, HeartPulse, KeyRound, MapPin, QrCode, Search, ShieldCheck, Users } from "lucide-react";
import { submitElderProfile, type ControlMode } from "@/lib/onboarding";
import {
  BirthdateCalendar,
  QrCodeGraphic,
  SetupShell,
  dietaryModeLabel,
} from "@/components/OnboardingWidgets";
import { useLanguage } from "@/lib/i18n";

const conditionPresets = ["Diabetes", "High blood pressure", "Low sodium", "Nut allergy"];

export function ElderSetup({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: () => Promise<void>;
}) {
  const { t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [setupMode, setSetupMode] = useState<"link" | "self">("link");
  const [controlMode, setControlMode] = useState<ControlMode>("caregiver_controlled");
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("1955-04-20");
  const [linkCode, setLinkCode] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);
  const [searchText, setSearchText] = useState("");
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function goBack() {
    setError("");
    if (step === 1) onBack();
    else setStep((current) => (current - 1) as 1 | 2 | 3 | 4);
  }

  function toggleCondition(item: string) {
    setConditions((prior) => (prior.includes(item) ? prior.filter((c) => c !== item) : [...prior, item]));
  }

  function addSearchCondition() {
    const trimmed = searchText.trim();
    if (!trimmed) return;
    if (!conditions.includes(trimmed)) setConditions((prior) => [...prior, trimmed]);
    setSearchText("");
  }

  function handleStepOneNext() {
    if (setupMode === "self" && fullName.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    setError("");
    setStep(setupMode === "link" ? 2 : 3);
  }

  async function handleSave() {
    setError("");
    setSubmitting(true);
    try {
      if (setupMode === "link" && linkCode.trim()) {
        await submitElderProfile({
          linkCode: linkCode.trim().toUpperCase(),
          controlMode,
        });
      } else {
        const effectiveName = fullName.trim().length >= 2 ? fullName.trim() : "Elder User";
        await submitElderProfile({
          controlMode: "self",
          profile: {
            fullName: effectiveName,
            dob: dob || undefined,
            locations: location.trim() ? [location.trim()] : [],
            medicalConditions: conditions,
            dietaryNotes: dietaryNotes.trim(),
          },
        });
      }
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not finish setup.");
    } finally {
      setSubmitting(false);
    }
  }

  const modeName = dietaryModeLabel(conditions, searchText);

  if (step === 1) {
    return (
      <SetupShell stepLabel="Setup - 2 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid dhz-elder-scale">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Users size={24} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.connectCaretakerTitle}</h1>
            <p className="dhz-screen-sub">{t.connectCaretakerSub}</p>

            <div className="dhz-toggle-pills">
              <button
                type="button"
                className={`dhz-sky-pill tap-64 ${setupMode === "link" ? "selected" : ""}`}
                aria-pressed={setupMode === "link"}
                onClick={() => setSetupMode("link")}
              >
                <span className={`dhz-stroke-radio ${setupMode === "link" ? "selected" : ""}`} />
                <span>{t.caregiverCodeOption}</span>
              </button>
              <button
                type="button"
                className={`dhz-sky-pill tap-64 ${setupMode === "self" ? "selected" : ""}`}
                aria-pressed={setupMode === "self"}
                onClick={() => setSetupMode("self")}
              >
                <span className={`dhz-stroke-radio ${setupMode === "self" ? "selected" : ""}`} />
                <span>{t.selfSetupOption}</span>
              </button>
            </div>

            {setupMode === "link" ? (
              <div className="dhz-field-stack">
                <button
                  type="button"
                  className={`dhz-choice-pill tap-64 ${controlMode === "caregiver_controlled" ? "selected" : ""}`}
                  onClick={() => setControlMode("caregiver_controlled")}
                >
                  <ShieldCheck size={20} strokeWidth={1.8} />
                  <span>{t.caregiverManagesOption}</span>
                  {controlMode === "caregiver_controlled" ? <Check size={18} strokeWidth={2} /> : null}
                </button>
                <button
                  type="button"
                  className={`dhz-choice-pill tap-64 ${controlMode === "self" ? "selected" : ""}`}
                  onClick={() => setControlMode("self")}
                >
                  <Users size={20} strokeWidth={1.8} />
                  <span>{t.chooseOwnOption}</span>
                  {controlMode === "self" ? <Check size={18} strokeWidth={2} /> : null}
                </button>
              </div>
            ) : (
              <label className="dhz-pill-input-wrap tap-64">
                <Users size={20} strokeWidth={1.75} />
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name (e.g., Ramesh Joshi)"
                  aria-label="Your name"
                />
              </label>
            )}
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><ShieldCheck size={24} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.birthdateVerification}</h2>
            <p className="dhz-screen-sub">{t.birthdateSub}</p>
            <BirthdateCalendar value={dob} onChange={setDob} />
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary tap-64" onClick={handleStepOneNext}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  if (step === 2) {
    return (
      <SetupShell stepLabel="Setup - 3 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid dhz-elder-scale">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><QrCode size={24} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.sendQrTitle}</h1>
            <p className="dhz-screen-sub">{t.sendQrSub}</p>
            <QrCodeGraphic seed={linkCode || "AZ14B3"} />
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><KeyRound size={24} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.inputPairingPin}</h2>
            <p className="dhz-screen-sub">{t.inputPairingPinSub}</p>

            <input
              className="dhz-big-code-field"
              value={linkCode}
              onChange={(e) => setLinkCode(e.target.value.toUpperCase())}
              placeholder="DHZ-XXXXXX"
              maxLength={12}
              aria-label="Caregiver link code"
            />
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button
            type="button"
            className="dhz-btn-primary tap-64"
            disabled={submitting}
            onClick={() => {
              if (linkCode.trim()) void handleSave();
              else setStep(3);
            }}
          >
            {submitting ? t.savingBtn : t.continueBtn}
          </button>
          <button
            type="button"
            className="dhz-btn-ghost"
            onClick={() => {
              setSetupMode("self");
              setLinkCode("");
              setStep(3);
            }}
          >
            {t.skipBtn}
          </button>
        </div>
      </SetupShell>
    );
  }

  if (step === 3) {
    return (
      <SetupShell stepLabel="Setup - 4 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid dhz-elder-scale">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><HeartPulse size={24} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.dietaryTitleSelf}</h1>
            <p className="dhz-screen-sub">
              {conditions.length ? `${modeName} · ${conditions.join(", ")}` : t.dietarySub}
            </p>

            <div className="dhz-inline-search">
              <label className="dhz-pill-input-wrap">
                <Search size={18} strokeWidth={1.75} />
                <input
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSearchCondition();
                    }
                  }}
                  placeholder={t.dietarySub}
                  aria-label="Describe dietary needs"
                />
              </label>
              <button type="button" className="dhz-btn-outline-pill" onClick={addSearchCondition}>{t.addBtn}</button>
            </div>

            <div className="dhz-chip-wrap">
              {conditionPresets.map((item) => {
                const active = conditions.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    className={`dhz-sky-pill tap-64 ${active ? "selected" : ""}`}
                    aria-pressed={active}
                    onClick={() => toggleCondition(item)}
                  >
                    <span className={`dhz-stroke-radio ${active ? "selected" : ""}`} />
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><MapPin size={24} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.selectAddressNotes}</h2>
            <p className="dhz-screen-sub">{t.selectAddressNotesSub}</p>

            <div className="dhz-field-stack">
              <label className="dhz-pill-input-wrap tap-64">
                <MapPin size={20} strokeWidth={1.75} />
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder={t.chooseAddress}
                  aria-label="Delivery address"
                />
              </label>

              <textarea
                className="dhz-textarea"
                rows={3}
                value={dietaryNotes}
                onChange={(e) => setDietaryNotes(e.target.value)}
                placeholder="e.g., less sugar, no peanuts"
                aria-label="Dietary notes"
              />
            </div>
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary tap-64" disabled={submitting} onClick={() => void handleSave()}>
            {submitting ? t.savingBtn : t.continueBtn}
          </button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  return (
    <SetupShell onBack={goBack} wide={false}>
      <div className="dhz-centered-flow dhz-elder-scale">
        <div className="dhz-panel-icon"><Check size={30} strokeWidth={2} /></div>
        <h1 className="dhz-screen-title">{t.allSetTitle}</h1>
        <p className="dhz-screen-sub">{t.allSetElderSub}</p>
        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary tap-64" onClick={() => void onComplete()}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </div>
    </SetupShell>
  );
}
