/**
 * Shared shape for the B2B supply application form.
 *
 * These live outside the action module on purpose: a `"use server"` file may
 * only export async functions, so a plain value like `initialFormState` cannot
 * sit next to the action.
 */

export type FormField =
  | "name"
  | "phone"
  | "company"
  | "type"
  | "region"
  | "city"
  | "address"
  | "note";

export type FormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<FormField, string>>;
};

export const initialFormState: FormState = { status: "idle" };

/** Maximum accepted length per field, enforced server-side. */
export const FIELD_LIMITS: Record<FormField, number> = {
  name: 80,
  phone: 32,
  company: 120,
  type: 64,
  region: 64,
  city: 80,
  address: 200,
  note: 1000,
};
