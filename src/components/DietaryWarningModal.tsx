import { useEffect } from "react";
import { Check, Sparkles, TriangleAlert, X } from "lucide-react";
import type { DietaryCheckResult } from "@/lib/onboarding";

export function DietaryWarningModal({
  itemName,
  check,
  canProceed,
  onClose,
  onProceed,
}: {
  itemName: string;
  check: DietaryCheckResult;
  canProceed: boolean;
  onClose: () => void;
  onProceed: () => void;
}) {
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div className="dietary-modal-backdrop" onClick={onClose}>
      <div
        className="dietary-modal"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dietary-warning-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dietary-modal-top">
          <span className={`severity-badge ${check.severity}`}>
            <TriangleAlert size={16} />
            {check.severity === "high" ? "High caution" : "Dietary check"}
          </span>
          <button type="button" className="dietary-close-btn" onClick={onClose} aria-label="Close warning">
            <X size={18} />
          </button>
        </div>

        <h2 id="dietary-warning-title">Check “{itemName}” before adding</h2>
        <p className="dietary-reason">{check.reason ?? "This item may conflict with your saved dietary rules."}</p>

        {check.saferAlternative && (
          <div className="dietary-alt-box">
            <Sparkles size={16} />
            <div>
              <strong>Suggested alternative</strong>
              <p>{check.saferAlternative}</p>
            </div>
          </div>
        )}

        <p className="dietary-disclaimer">
          Helpful AI reminder, not medical advice. Always double-check the actual product label.
        </p>

        <div className="dietary-modal-actions">
          <button type="button" className="onboarding-primary-btn" onClick={onClose}>
            <Check size={17} /> {canProceed ? "Skip this item" : "Got it"}
          </button>
          {canProceed && (
            <button type="button" className="onboarding-secondary-btn" onClick={onProceed}>
              Add anyway
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
