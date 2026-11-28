import { z } from "zod";

export const OPEN_TIME = "07:30";
export const CLOSE_TIME = "20:30";

export function isWithinHours(time: string): boolean {
  return time >= OPEN_TIME && time <= CLOSE_TIME;
}

export const pickupSchema = z.object({
  nombre: z.string().trim().min(1, "Escribe tu nombre completo.").max(100, "Máximo 100 caracteres."),
  contacto: z
    .string()
    .trim()
    .min(1, "Escribe un teléfono o correo electrónico.")
    .max(120, "Máximo 120 caracteres.")
    .refine(
      (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/\D/g, "").length >= 10,
      "Ingresa un correo válido o un teléfono de 10 dígitos.",
    ),
  producto: z.string().min(1, "Selecciona un producto o bebida."),
  hora: z
    .string()
    .min(1, "Elige una hora de recolección.")
    .refine(isWithinHours, "Elige una hora entre 7:30 y 20:30 (sábados hasta 14:00)."),
  notas: z.string().trim().max(500, "Máximo 500 caracteres."),
});

export type PickupData = z.infer<typeof pickupSchema>;
export type PickupErrors = Partial<Record<keyof PickupData, string>>;

export function validatePickup(input: PickupData): { ok: true; data: PickupData } | { ok: false; errors: PickupErrors } {
  const r = pickupSchema.safeParse(input);
  if (r.success) return { ok: true, data: r.data };
  const errors: PickupErrors = {};
  for (const issue of r.error.issues) {
    const key = issue.path[0] as keyof PickupData;
    if (!errors[key]) errors[key] = issue.message;
  }
  return { ok: false, errors };
}

export function generateFolio(): string {
  return `CAL-${Math.floor(1000 + Math.random() * 9000)}`;
}
