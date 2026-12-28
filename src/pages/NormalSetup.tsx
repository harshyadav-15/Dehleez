import { useState } from "react";
import { Check, Clock3, HeartPulse, MapPin, Plus, Search, ShoppingBasket, UserRound, X } from "lucide-react";
import { submitNormalProfile, type AutoPlanFrequency } from "@/lib/onboarding";
import { BirthdateCalendar, SetupShell, dietaryModeLabel } from "@/components/OnboardingWidgets";
import { useLanguage } from "@/lib/i18n";

const conditionPresets = ["Diabetes", "High blood pressure", "Lactose intolerance", "Nut allergy", "Gluten sensitivity"];

export function NormalSetup({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: () => Promise<void>;
}) {
  const { t } = useLanguage();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("1995-04-20");
  const [location, setLocation] = useState("");
  const [conditions, setConditions] = useState<string[]>([]);
  const [conditionSearch, setConditionSearch] = useState("");
  const [smartModeEnabled, setSmartModeEnabled] = useState(true);
  const [dietaryNotes, setDietaryNotes] = useState("");
  const [enablePlan, setEnablePlan] = useState(true);
  const [planName, setPlanName] = useState("Weekly Essentials");
  const [planFrequency, setPlanFrequency] = useState<AutoPlanFrequency>("weekly");
  const [planItemInput, setPlanItemInput] = useState("");
  const [planItems, setPlanItems] = useState<string[]>(["Milk 1L", "Whole wheat bread", "Fresh curd"]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const frequencies: { id: AutoPlanFrequency; label: string }[] = [
    { id: "weekly", label: t.weekly },
    { id: "biweekly", label: t.biweekly },
    { id: "monthly", label: t.monthly },
  ];

  function goBack() {
    setError("");
    if (step === 1) onBack();
    else setStep((current) => (current - 1) as 1 | 2 | 3 | 4);
  }

  function toggleCondition(item: string) {
    setConditions((prior) => (prior.includes(item) ? prior.filter((c) => c !== item) : [...prior, item]));
  }

  function addSearchCondition() {
    const trimmed = conditionSearch.trim();
    if (!trimmed) return;
    if (!conditions.includes(trimmed)) setConditions((prior) => [...prior, trimmed]);
    setConditionSearch("");
  }

  function addPlanItem() {
    const trimmed = planItemInput.trim();
    if (!trimmed) return;
    if (!planItems.includes(trimmed)) setPlanItems((prior) => [...prior, trimmed]);
    setPlanItemInput("");
  }

  function handleStepOneNext() {
    if (fullName.trim().length < 2) {
      setError("Please enter your name (at least 2 characters).");
      return;
    }
    setError("");
    setStep(2);
  }

  async function handleSave() {
    if (enablePlan && planItems.length === 0) {
      setError("Add at least one item to your plan, or switch the auto-plan off.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await submitNormalProfile({
        fullName: fullName.trim(),
        dob: dob || undefined,
        locations: location.trim() ? [location.trim()] : [],
        medicalConditions: smartModeEnabled ? conditions : [],
        dietaryNotes: dietaryNotes.trim(),
        autoPlan: enablePlan
          ? {
              planName: planName.trim() || "Weekly Essentials",
              items: planItems,
              frequency: planFrequency,
            }
          : undefined,
      });
      setStep(4);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save profile.");
    } finally {
      setSubmitting(false);
    }
  }

  const modeName = dietaryModeLabel(conditions, conditionSearch);

  if (step === 1) {
    return (
      <SetupShell stepLabel="Setup - 2 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><UserRound size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.helloCustomer}</h1>
            <p className="dhz-screen-sub">{t.helloCustomerSub}</p>

            <div className="dhz-field-stack">
              <label className="dhz-pill-input-wrap">
                <UserRound size={17} strokeWidth={1.75} />
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name (e.g., Kabir Sharma)"
                  aria-label="Your name"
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
            <div className="dhz-panel-icon"><ShoppingBasket size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.birthdateVerification}</h2>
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
    return (
      <SetupShell stepLabel="Setup - 3 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><HeartPulse size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.dietaryTitleSelf}</h1>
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
                const active = conditions.includes(item);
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
            </div>
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Check size={22} strokeWidth={1.75} /></div>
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
                <span>{t.skipBtn}</span>
              </button>
            </div>

            <textarea
              className="dhz-textarea"
              rows={3}
              value={dietaryNotes}
              onChange={(e) => setDietaryNotes(e.target.value)}
              placeholder="Optional dietary notes"
              aria-label="Optional dietary notes"
            />
          </section>
        </div>

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => setStep(3)}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  if (step === 3) {
    return (
      <SetupShell stepLabel="Setup - 4 of 5" onBack={goBack}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Clock3 size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.autoPlanTitle}</h1>
            <p className="dhz-screen-sub">{t.autoPlanSub}</p>

            <div className="dhz-toggle-pills">
              <button
                type="button"
                className={`dhz-sky-pill ${enablePlan ? "selected" : ""}`}
                aria-pressed={enablePlan}
                onClick={() => setEnablePlan(true)}
              >
                <span className={`dhz-stroke-radio ${enablePlan ? "selected" : ""}`} />
                <span>{t.planOn}</span>
              </button>
              <button
                type="button"
                className={`dhz-sky-pill ${!enablePlan ? "selected" : ""}`}
                aria-pressed={!enablePlan}
                onClick={() => setEnablePlan(false)}
              >
                <span className={`dhz-stroke-radio ${!enablePlan ? "selected" : ""}`} />
                <span>{t.noPlan}</span>
              </button>
            </div>

            {enablePlan ? (
              <div className="dhz-field-stack">
                <label className="dhz-pill-input-wrap">
                  <ShoppingBasket size={17} strokeWidth={1.75} />
                  <input value={planName} onChange={(e) => setPlanName(e.target.value)} aria-label="Plan name" />
                </label>

                <div className="dhz-chip-wrap">
                  {frequencies.map((freq) => {
                    const active = planFrequency === freq.id;
                    return (
                      <button
                        key={freq.id}
                        type="button"
                        className={`dhz-sky-pill ${active ? "selected" : ""}`}
                        aria-pressed={active}
                        onClick={() => setPlanFrequency(freq.id)}
                      >
                        <span className={`dhz-stroke-radio ${active ? "selected" : ""}`} />
                        <span>{freq.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </section>

          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><ShoppingBasket size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.recurringBasketTitle}</h2>
            <p className="dhz-screen-sub">{t.recurringBasketSub}</p>

            <div className="dhz-inline-search">
              <label className="dhz-pill-input-wrap">
                <Plus size={17} strokeWidth={1.75} />
                <input
                  value={planItemInput}
                  onChange={(e) => setPlanItemInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addPlanItem();
                    }
                  }}
                  placeholder="Add item (e.g., Bananas)"
                  aria-label="Add grocery item"
                  disabled={!enablePlan}
                />
              </label>
              <button type="button" className="dhz-btn-outline-pill" disabled={!enablePlan} onClick={addPlanItem}>
                {t.addBtn}
              </button>
            </div>

            <div className="dhz-chip-wrap">
              {planItems.map((item) => (
                <span key={item} className="dhz-removable-pill">
                  <span>{item}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${item}`}
                    onClick={() => setPlanItems((prior) => prior.filter((entry) => entry !== item))}
                  >
                    <X size={14} strokeWidth={2} />
                  </button>
                </span>
              ))}
            </div>
          </section>
        </div>

        {error ? <p className="dhz-error-banner" role="alert">{error}</p> : null}

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" disabled={submitting} onClick={() => void handleSave()}>
            {submitting ? t.savingBtn : t.continueBtn}
          </button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </SetupShell>
    );
  }

  return (
    <SetupShell onBack={goBack} wide={false}>
      <div className="dhz-centered-flow">
        <div className="dhz-panel-icon"><Check size={28} strokeWidth={2} /></div>
        <h1 className="dhz-screen-title">{t.allSetTitle}</h1>
        <p className="dhz-screen-sub">{t.allSetSub}</p>
        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => void onComplete()}>{t.continueBtn}</button>
          <button type="button" className="dhz-btn-ghost" onClick={goBack}>{t.backBtn}</button>
        </div>
      </div>
    </SetupShell>
  );
}
