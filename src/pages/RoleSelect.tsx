import { useState } from "react";
import { ArrowRight, Globe, ShieldCheck, ShoppingBasket, UserRound, Users } from "lucide-react";
import type { AppProfile, UserRole } from "@/lib/onboarding";
import { SetupShell, saveDraftMeta } from "@/components/OnboardingWidgets";
import { languageOptions, useLanguage, type SupportedLanguage } from "@/lib/i18n";

export function RoleSelect({
  existingProfile,
  onSelect,
  onContinue,
}: {
  existingProfile: AppProfile | null;
  onSelect: (role: UserRole) => void;
  onContinue: () => void;
}) {
  const { language, setLanguage, t } = useLanguage();
  const [step, setStep] = useState<"welcome" | "prefs" | "role">("welcome");
  const [selectedAge, setSelectedAge] = useState<string>("Adults");
  const [ageNotice, setAgeNotice] = useState("");
  const [heroImageMissing, setHeroImageMissing] = useState(false);

  const ageRanges = [
    { id: "Youngsters", label: t.youngsters, range: "0-18", tone: "light" },
    { id: "Adults", label: t.adults, range: "18-55", tone: "mid" },
    { id: "Elderly", label: t.elderly, range: "55+", tone: "deep" },
  ] as const;

  function pickLanguage(next: SupportedLanguage) {
    setLanguage(next);
    saveDraftMeta({ language: next });
  }

  function pickAge(id: string, range: string) {
    setSelectedAge(id);
    saveDraftMeta({ ageRange: `${id} (${range})` });
    setAgeNotice(id === "Youngsters" ? t.under18Notice : "");
  }

  if (step === "welcome") {
    return (
      <main className="dhz-warm-stage">
        <div className="dhz-surface dhz-surface-wide dhz-welcome-card">
          <section className="dhz-welcome-hero">
            <div className="dhz-welcome-copy">
              <div className="dhz-powered-row">
                <span>{t.poweredBy}</span>
                <span className="dhz-powered-tag">Swiggy</span>
              </div>
              <h1 className="dhz-display-wordmark">Dehleez</h1>
              <p className="dhz-welcome-tagline">{t.tagline}</p>
              <p className="dhz-welcome-desc">{t.welcomeSub}</p>
            </div>
            <div className="dhz-welcome-art">
              {!heroImageMissing ? (
                <img
                  src="/welcome-hero.png"
                  alt="Delivery partner handing fresh groceries to a smiling elderly couple"
                  className="dhz-welcome-hero-img"
                  onError={() => setHeroImageMissing(true)}
                />
              ) : (
                <div className="dhz-welcome-art-fallback">
                  Place <code>image-Photoroom (1).png</code> in <code>public/welcome-hero.png</code>
                </div>
              )}
            </div>
          </section>

          <div className="dhz-welcome-bottom">
            <div className="dhz-welcome-lang-bar" role="radiogroup" aria-label={t.preferredLanguage}>
              <span className="dhz-welcome-lang-label">
                <Globe size={16} strokeWidth={1.8} /> {t.preferredLanguage}
              </span>
              <div className="dhz-welcome-lang-pills">
                {languageOptions.map((item) => {
                  const active = language === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`dhz-sky-pill ${active ? "selected" : ""}`}
                      onClick={() => pickLanguage(item.id)}
                    >
                      <span className={`dhz-stroke-radio ${active ? "selected" : ""}`} />
                      <span>{item.nativeLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="dhz-action-center">
              <button type="button" className="dhz-btn-primary" onClick={() => setStep("prefs")}>
                {t.getStarted}
              </button>
              {existingProfile ? (
                <button type="button" className="dhz-btn-ghost" onClick={onContinue}>
                  {t.continueAs} {existingProfile.full_name} ({existingProfile.role}) <ArrowRight size={15} strokeWidth={1.8} />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (step === "prefs") {
    return (
      <SetupShell stepLabel="Setup - 1 of 5" onBack={() => setStep("welcome")}>
        <div className="dhz-two-task-grid">
          <section className="dhz-task-panel">
            <div className="dhz-panel-icon"><Globe size={22} strokeWidth={1.75} /></div>
            <h1 className="dhz-screen-title">{t.preferredLanguage}</h1>
            <p className="dhz-screen-sub">{t.preferredLanguageSub}</p>
            <div className="dhz-lang-grid" role="radiogroup" aria-label={t.preferredLanguage}>
              {languageOptions.map((item) => {
                const active = language === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`dhz-sky-pill ${active ? "selected" : ""}`}
                    onClick={() => pickLanguage(item.id)}
                  >
                    <span className={`dhz-stroke-radio ${active ? "selected" : ""}`} />
                    <span>{item.nativeLabel}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="dhz-task-panel dhz-task-peach">
            <div className="dhz-panel-icon"><UserRound size={22} strokeWidth={1.75} /></div>
            <h2 className="dhz-screen-title">{t.ageRangeTitle}</h2>
            <p className="dhz-screen-sub">{t.ageRangeSub}</p>
            <div className="dhz-pill-stack">
              {ageRanges.map((item) => {
                const active = selectedAge === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    className={`dhz-age-pill dhz-age-${item.tone} ${active ? "active" : ""}`}
                    onClick={() => pickAge(item.id, item.range)}
                  >
                    <span>{item.label}</span>
                    <span>{item.range}</span>
                  </button>
                );
              })}
            </div>
            {ageNotice ? <p className="dhz-inline-toast" role="status">{ageNotice}</p> : null}
          </section>
        </div>

        <div className="dhz-action-center">
          <button type="button" className="dhz-btn-primary" onClick={() => setStep("role")}>
            {t.continueBtn}
          </button>
          <button type="button" className="dhz-btn-ghost" onClick={() => setStep("welcome")}>
            {t.backBtn}
          </button>
        </div>
      </SetupShell>
    );
  }

  return (
    <SetupShell stepLabel="Setup - 1 of 5" onBack={() => setStep("prefs")} wide={false}>
      <div className="dhz-centered-flow">
        <div className="dhz-panel-icon"><Users size={24} strokeWidth={1.75} /></div>
        <h1 className="dhz-screen-title">{t.whoSettingUpAs}</h1>
        <p className="dhz-screen-sub">{t.whoSettingUpAsSub}</p>

        <div className="dhz-role-stack">
          <button type="button" className="dhz-saffron-pill" onClick={() => onSelect("caregiver")}>
            <ShieldCheck size={20} strokeWidth={1.8} />
            <span>{t.roleCaregiver}</span>
            <ArrowRight size={18} strokeWidth={1.8} />
          </button>

          <button type="button" className="dhz-saffron-pill" onClick={() => onSelect("elder")}>
            <Users size={20} strokeWidth={1.8} />
            <span>{t.roleElder}</span>
            <ArrowRight size={18} strokeWidth={1.8} />
          </button>

          <button type="button" className="dhz-saffron-pill" onClick={() => onSelect("normal")}>
            <ShoppingBasket size={20} strokeWidth={1.8} />
            <span>{t.roleCustomer}</span>
            <ArrowRight size={18} strokeWidth={1.8} />
          </button>
        </div>

        <div className="dhz-action-center">
          {existingProfile ? (
            <button type="button" className="dhz-btn-primary" onClick={onContinue}>
              {t.continueAs} {existingProfile.full_name}
            </button>
          ) : null}
          <button type="button" className="dhz-btn-ghost" onClick={() => setStep("prefs")}>
            {t.backBtn}
          </button>
        </div>
      </div>
    </SetupShell>
  );
}
