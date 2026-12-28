import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import type { Request, Response } from "express";
import { z } from "zod";
import { requirePool } from "./database.js";
import { ensureSession, existingSession } from "./session.js";

function hashPin(pin: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(Buffer.from(pin, "utf8"), Buffer.from(salt, "utf8"), 64);
  return `${salt}:${derived.toString("hex")}`;
}

export function verifyPin(pin: string, stored: string): boolean {
  const [salt, savedHex] = stored.split(":");
  if (!salt || !savedHex) return false;
  const derived = scryptSync(Buffer.from(pin, "utf8"), Buffer.from(salt, "utf8"), 64);
  const saved = Buffer.from(savedHex, "hex");
  return saved.length === derived.length && timingSafeEqual(saved, derived);
}

const baseProfileSchema = z.object({
  fullName: z.string().min(2).max(120),
  dob: z.string().optional(),
  locations: z.array(z.string().min(2)).default([]),
  medicalConditions: z.array(z.string()).default([]),
  dietaryNotes: z.string().max(400).default(""),
});

const caregiverSchema = baseProfileSchema.extend({
  pin: z.string().regex(/^\d{4,6}$/, "Use a 4 to 6 digit PIN."),
  walletLimitPaise: z.number().int().min(0).default(0),
});

const elderSchema = z.object({
  linkCode: z.string().trim().toUpperCase().optional(),
  controlMode: z.enum(["caregiver_controlled", "self"]).default("caregiver_controlled"),
  profile: baseProfileSchema.optional(),
});

const normalSchema = baseProfileSchema.extend({
  autoPlan: z
    .object({
      planName: z.string().min(2).max(80),
      items: z.array(z.string().min(1)).min(1),
      frequency: z.enum(["weekly", "biweekly", "monthly"]),
    })
    .optional(),
});

export async function getOnboardingStatus(request: Request, response: Response) {
  const session = await existingSession(request);
  if (!session) return response.json({ onboarded: false, profile: null });
  const db = requirePool();
  const r = await db.query(
    `SELECT id, role, full_name, medical_conditions_json, wallet_limit_paise,
            wallet_spent_paise, control_mode, caregiver_link_code, linked_profile_id
     FROM app_profiles WHERE session_hash = $1 ORDER BY created_at DESC LIMIT 1`,
    [session.sessionHash],
  );
  if (!r.rows[0]) return response.json({ onboarded: false, profile: null });
  return response.json({ onboarded: true, profile: r.rows[0] });
}

export async function createCaregiverProfile(request: Request, response: Response) {
  const parsed = caregiverSchema.safeParse(request.body);
  if (!parsed.success) return response.status(400).json({ error: parsed.error.issues[0]?.message });
  const session = await ensureSession(request, response);
  const id = randomUUID();
  const linkCode = `DHZ-${randomBytes(3).toString("hex").toUpperCase()}`;
  const d = parsed.data;
  await requirePool().query(
    `INSERT INTO app_profiles
       (id, session_hash, role, full_name, dob, locations_json, medical_conditions_json,
        dietary_notes, pin_hash, wallet_limit_paise, control_mode, caregiver_link_code)
     VALUES ($1,$2,'caregiver',$3,$4,$5,$6,$7,$8,$9,'caregiver_controlled',$10)`,
    [
      id,
      session.sessionHash,
      d.fullName,
      d.dob ?? null,
      JSON.stringify(d.locations),
      JSON.stringify(d.medicalConditions),
      d.dietaryNotes,
      hashPin(d.pin),
      d.walletLimitPaise,
      linkCode,
    ],
  );
  return response.status(201).json({ id, role: "caregiver", linkCode });
}

export async function createElderProfile(request: Request, response: Response) {
  const parsed = elderSchema.safeParse(request.body);
  if (!parsed.success) return response.status(400).json({ error: parsed.error.issues[0]?.message });
  const session = await ensureSession(request, response);
  const db = requirePool();

  if (parsed.data.linkCode) {
    const cg = await db.query<{
      id: string; full_name: string; dob: string | null; locations_json: string;
      medical_conditions_json: string; dietary_notes: string; wallet_limit_paise: number;
    }>(
      `SELECT id, full_name, dob, locations_json, medical_conditions_json, dietary_notes, wallet_limit_paise
       FROM app_profiles WHERE caregiver_link_code = $1 AND role = 'caregiver' LIMIT 1`,
      [parsed.data.linkCode],
    );
    if (!cg.rows[0]) return response.status(404).json({ error: "Caregiver code not found." });
    const row = cg.rows[0];
    const id = randomUUID();
    await db.query(
      `INSERT INTO app_profiles
         (id, session_hash, role, full_name, dob, locations_json, medical_conditions_json,
          dietary_notes, wallet_limit_paise, control_mode, linked_profile_id)
       VALUES ($1,$2,'elder',$3,$4,$5,$6,$7,$8,$9,$10)`,
      [id, session.sessionHash, row.full_name, row.dob, row.locations_json, row.medical_conditions_json, row.dietary_notes, row.wallet_limit_paise, parsed.data.controlMode, row.id],
    );
    return response.status(201).json({ id, role: "elder", linkedToCaregiver: true });
  }

  if (!parsed.data.profile) return response.status(400).json({ error: "Provide elder details or a caregiver code." });
  const id = randomUUID();
  const p = parsed.data.profile;
  await db.query(
    `INSERT INTO app_profiles
       (id, session_hash, role, full_name, dob, locations_json, medical_conditions_json, dietary_notes, control_mode)
     VALUES ($1,$2,'elder',$3,$4,$5,$6,$7,'self')`,
    [id, session.sessionHash, p.fullName, p.dob ?? null, JSON.stringify(p.locations), JSON.stringify(p.medicalConditions), p.dietaryNotes],
  );
  return response.status(201).json({ id, role: "elder", linkedToCaregiver: false });
}

export async function createNormalProfile(request: Request, response: Response) {
  const parsed = normalSchema.safeParse(request.body);
  if (!parsed.success) return response.status(400).json({ error: parsed.error.issues[0]?.message });
  const session = await ensureSession(request, response);
  const db = requirePool();
  const id = randomUUID();
  const d = parsed.data;
  await db.query(
    `INSERT INTO app_profiles
       (id, session_hash, role, full_name, dob, locations_json, medical_conditions_json, dietary_notes, control_mode)
     VALUES ($1,$2,'normal',$3,$4,$5,$6,$7,'self')`,
    [id, session.sessionHash, d.fullName, d.dob ?? null, JSON.stringify(d.locations), JSON.stringify(d.medicalConditions), d.dietaryNotes],
  );
  if (d.autoPlan) {
    await db.query(
      `INSERT INTO auto_delivery_plans (id, profile_id, plan_name, items_json, frequency)
       VALUES ($1,$2,$3,$4,$5)`,
      [randomUUID(), id, d.autoPlan.planName, JSON.stringify(d.autoPlan.items), d.autoPlan.frequency],
    );
  }
  return response.status(201).json({ id, role: "normal", autoPlanSaved: Boolean(d.autoPlan) });
}
