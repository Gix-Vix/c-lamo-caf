import { useState, type FormEvent } from "react";
import { CheckCircle2, X } from "lucide-react";
import { CLOSE_TIME, OPEN_TIME, generateFolio, validatePickup, type PickupData, type PickupErrors } from "@/lib/pickup";
import { MENU } from "./data";
import { btnPrimary } from "./Sections";

const EMPTY: PickupData = { nombre: "", contacto: "", producto: "", hora: "", notas: "" };
const field = "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground outline-hidden transition focus:border-primary focus:ring-3 focus:ring-ring/25";

export function PedidoForm() {
  const [values, setValues] = useState<PickupData>(EMPTY);
  const [errors, setErrors] = useState<PickupErrors>({});
  const [confirmado, setConfirmado] = useState<(PickupData & { folio: string }) | null>(null);

  const set = (k: keyof PickupData) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => { const n = { ...er }; delete n[k]; return n; });
  };

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const r = validatePickup(values);
    if (!r.ok) { setErrors(r.errors); return; }
    setConfirmado({ ...r.data, folio: generateFolio() });
    setValues(EMPTY);
    setErrors({});
  }

  const err = (k: keyof PickupData) => errors[k] && <p id={`${k}-error`} className="mt-1 text-sm text-destructive">{errors[k]}</p>;
  const aria = (k: keyof PickupData) => ({ "aria-invalid": !!errors[k], ...(errors[k] ? { "aria-describedby": `${k}-error` } : {}) });

  return (
    <section id="pedidos" className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">Pedidos</p>
          <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">Pedido para recoger (Pick-Up) o contacto</h2>
          <p className="mt-4 text-muted-foreground">Déjanos tu pedido y lo tendremos listo a la hora que elijas.</p>
        </div>

        {confirmado ? (
          <div role="status" className="relative rounded-2xl border border-primary/30 bg-card p-7 shadow-soft sm:p-9">
            <button type="button" aria-label="Cerrar confirmación" onClick={() => setConfirmado(null)} className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-muted">
              <X className="size-5" />
            </button>
            <CheckCircle2 className="size-12 text-primary" />
            <h3 className="mt-4 font-serif text-2xl font-bold">¡Pedido recibido!</h3>
            <p className="mt-1 text-muted-foreground">Folio: <span className="font-mono text-lg font-bold text-primary">{confirmado.folio}</span></p>
            <dl className="mt-6 grid gap-3 rounded-xl bg-secondary p-5 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Nombre</dt><dd className="font-semibold break-words">{confirmado.nombre}</dd></div>
              <div><dt className="text-muted-foreground">Contacto</dt><dd className="font-semibold break-words">{confirmado.contacto}</dd></div>
              <div><dt className="text-muted-foreground">Producto</dt><dd className="font-semibold">{confirmado.producto}</dd></div>
              <div><dt className="text-muted-foreground">Hora de recolección</dt><dd className="font-semibold">{confirmado.hora} hrs</dd></div>
              <div className="sm:col-span-2"><dt className="text-muted-foreground">Notas</dt><dd className="font-semibold break-words">{confirmado.notas || "Sin notas"}</dd></div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" className={btnPrimary} onClick={() => setConfirmado(null)}>Hacer otro pedido</button>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={onSubmit} className="grid gap-5 rounded-2xl bg-card p-6 shadow-soft sm:grid-cols-2 sm:p-9">
            <div className="sm:col-span-2">
              <label htmlFor="nombre" className="mb-1.5 block text-sm font-semibold">Nombre completo *</label>
              <input id="nombre" className={field} value={values.nombre} onChange={set("nombre")} maxLength={100} autoComplete="name" {...aria("nombre")} />
              {err("nombre")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="contacto" className="mb-1.5 block text-sm font-semibold">Teléfono o correo electrónico *</label>
              <input id="contacto" className={field} value={values.contacto} onChange={set("contacto")} maxLength={120} {...aria("contacto")} />
              {err("contacto")}
            </div>
            <div>
              <label htmlFor="producto" className="mb-1.5 block text-sm font-semibold">Producto o bebida de interés *</label>
              <select id="producto" className={field} value={values.producto} onChange={set("producto")} {...aria("producto")}>
                <option value="">Selecciona una opción</option>
                {MENU.map((c) => (
                  <optgroup key={c.categoria} label={c.categoria}>
                    {c.items.map((i) => <option key={i.nombre} value={i.nombre}>{i.nombre} — ${i.precio}</option>)}
                  </optgroup>
                ))}
              </select>
              {err("producto")}
            </div>
            <div>
              <label htmlFor="hora" className="mb-1.5 block text-sm font-semibold">Hora aproximada de recolección *</label>
              <input id="hora" type="time" min={OPEN_TIME} max={CLOSE_TIME} className={field} value={values.hora} onChange={set("hora")} {...aria("hora")} />
              {err("hora")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="notas" className="mb-1.5 block text-sm font-semibold">Notas adicionales</label>
              <textarea id="notas" rows={3} maxLength={500} className={field} placeholder="Ej. leche vegetal, sin azúcar, alergias…" value={values.notas} onChange={set("notas")} {...aria("notas")} />
              {err("notas")}
            </div>
            <div className="sm:col-span-2">
              <button type="submit" className={`${btnPrimary} w-full sm:w-auto`}>Enviar pedido</button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
