import { describe, expect, it } from "vitest";
import { generateFolio, validatePickup } from "@/lib/pickup";

const base = { nombre: "Ana López", contacto: "3310464240", producto: "Latte artesanal", hora: "09:00", notas: "" };

describe("pedido pick-up", () => {
  it("acepta un pedido completo", () => expect(validatePickup(base).ok).toBe(true));
  it("exige los campos obligatorios", () => {
    const r = validatePickup({ ...base, nombre: "", contacto: "", producto: "", hora: "" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errors).sort()).toEqual(["contacto", "hora", "nombre", "producto"]);
  });
  it("rechaza horas fuera del horario", () => {
    expect(validatePickup({ ...base, hora: "07:00" }).ok).toBe(false);
    expect(validatePickup({ ...base, hora: "21:00" }).ok).toBe(false);
  });
  it("genera folio", () => expect(generateFolio()).toMatch(/^CAL-\d{4}$/));
});
