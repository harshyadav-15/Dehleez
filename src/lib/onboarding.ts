export type UserRole = "caregiver" | "elder" | "normal";
export type ControlMode = "caregiver_controlled" | "self";
export type AutoPlanFrequency = "weekly" | "biweekly" | "monthly";

export type AppProfile = {
  id: string;
  role: UserRole;
  full_name: string;
  medical_conditions_json: string;
  wallet_limit_paise: number;
  wallet_spent_paise: number;
  control_mode: ControlMode;
  caregiver_link_code: string | null;
  linked_profile_id: string | null;
};

export type OnboardingStatus = {
  onboarded: boolean;
  profile: AppProfile | null;
};

export type DietaryCheckResult = {
  warn: boolean;
  severity: "none" | "caution" | "high";
  reason: string | null;
  saferAlternative: string | null;
};

export type BaseProfileInput = {
  fullName: string;
  dob?: string;
  locations: string[];
  medicalConditions: string[];
  dietaryNotes: string;
};

export function parseStringArray(raw?: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((item): item is string => typeof item === "string") : [];
  } catch {
    return [];
  }
}

export function formatRupeesFromPaise(paise: number): string {
  const rupees = Math.round(paise / 100);
  return `₹${rupees.toLocaleString("en-IN")}`;
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    credentials: "same-origin",
    ...init,
    headers: { "Content-Type": "application/json" },
  });
  const payload = (await response.json().catch(() => ({}))) as { error?: string } & T;
  if (!response.ok) {
    throw new Error(payload.error || "Something went wrong. Please try again.");
  }
  return payload;
}

export function getOnboardingStatus(): Promise<OnboardingStatus> {
  return requestJson<OnboardingStatus>("/api/onboarding/status");
}

export function submitCaregiverProfile(
  input: BaseProfileInput & { pin: string; walletLimitPaise: number },
): Promise<{ id: string; role: "caregiver"; linkCode: string }> {
  return requestJson("/api/onboarding/caregiver", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function submitElderProfile(
  input: { linkCode?: string; controlMode: ControlMode; profile?: BaseProfileInput },
): Promise<{ id: string; role: "elder"; linkedToCaregiver: boolean }> {
  return requestJson("/api/onboarding/elder", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function submitNormalProfile(
  input: BaseProfileInput & {
    autoPlan?: { planName: string; items: string[]; frequency: AutoPlanFrequency };
  },
): Promise<{ id: string; role: "normal"; autoPlanSaved: boolean }> {
  return requestJson("/api/onboarding/normal", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function runDietaryCheck(input: {
  itemName: string;
  description?: string;
  conditions: string[];
  notes?: string;
}): Promise<DietaryCheckResult> {
  return requestJson<DietaryCheckResult>("/api/dietary/check", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
