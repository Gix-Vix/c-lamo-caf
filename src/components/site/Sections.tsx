import { Coffee, Leaf, Egg, Croissant, Wifi, Laptop, PawPrint, Sprout, CreditCard, ShoppingBag, Star, MapPin, Clock, Phone, Navigation } from "lucide-react";
import { DIRECCION, HORARIOS, MAPS_URL, MENU, RESENAS } from "./data";

const btn = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300";
export const btnPrimary = `${btn} bg-primary text-primary-foreground shadow-soft hover:-translate-y-0.5 hover:bg-primary-hover`;
const btnGhost = `${btn} border border-espresso-foreground/60 text-espresso-foreground hover:bg-espresso-foreground hover:text-espresso`;

function Heading({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-primary">{kicker}</p>
      <h2 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      {children && <p className="mt-4 text-muted-foreground">{children}</p>}
    </div>
  );
}

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[92vh] items-center overflow-hidden pt-16">
      <img src="/images/hero-cafe.jpg" alt="Latte con arte y pan artesanal en Cálamo" className="absolute inset-0 size-full object-cover" fetchPriority="high" width={1600} height={1008} />
      <div className="absolute inset-0 bg-linear-to-r from-espresso/90 via-espresso/70 to-espresso/30" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-20">
        <div className="max-w-xl text-espresso-foreground">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-primary">Arcos de Guadalupe · Zapopan</p>
          <h1 className="font-serif text-4xl font-bold leading-tight text-background sm:text-6xl">Cálamo Cafetería de Especialidad</h1>
          <p className="mt-6 text-lg leading-relaxed">
            Café artesanal preparado con calma, un ambiente tranquilo para trabajar o platicar, y desayunos hechos al momento en el corazón de Arcos de Guadalupe.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#pedidos" className={btnPrimary}>Hacer Pedido Pick-Up</a>
            <a href="#menu" className={btnGhost}>Ver Menú</a>
          </div>
        </div>
      </div>
    </section>
  );
}

const AMENIDADES = [
  { icon: Wifi, t: "Wi-Fi gratuito", d: "Conexión rápida y sin costo para todos." },
  { icon: Laptop, t: "Ideal para trabajar", d: "Mesas cómodas y contactos para tu laptop." },
  { icon: PawPrint, t: "Pet-friendly", d: "Tu mascota es bienvenida con nosotros." },
  { icon: Sprout, t: "Vegetariano y orgánico", d: "Opciones frescas para todos los gustos." },
  { icon: CreditCard, t: "Pago con tarjeta", d: "Aceptamos débito y crédito." },
  { icon: ShoppingBag, t: "Mesa, para llevar y domicilio", d: "Disfruta Cálamo donde prefieras." },
];

export function Nosotros() {
  return (
    <section id="nosotros" className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Nosotros" title="Un rincón cálido para tu café">
          En Cálamo creemos que una buena taza merece su tiempo. Seleccionamos granos de especialidad, horneamos a diario y cuidamos cada detalle para que te sientas en casa, ya sea que vengas a trabajar, a desayunar o a platicar sin prisa.
        </Heading>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENIDADES.map(({ icon: Icon, t, d }) => (
            <div key={t} className="rounded-2xl bg-card p-6 shadow-card transition-transform duration-300 hover:-translate-y-1">
              <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ICONS = { coffee: Coffee, leaf: Leaf, egg: Egg, croissant: Croissant };

export function Menu() {
  return (
    <section id="menu" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Menú destacado" title="Hecho con calma, servido con cariño">Precios sugeridos en MXN.</Heading>
        <div className="grid gap-6 lg:grid-cols-2">
          {MENU.map((cat) => {
            const Icon = ICONS[cat.icon];
            return (
              <article key={cat.categoria} className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
                <div className="mb-5 flex items-center gap-3">
                  <div className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">{cat.categoria}</h3>
                </div>
                <ul className="divide-y divide-border">
                  {cat.items.map((it) => (
                    <li key={it.nombre} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 py-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground">{it.nombre}</p>
                        <p className="text-sm text-muted-foreground">{it.desc}</p>
                      </div>
                      <p className="font-serif font-bold text-primary">${it.precio}</p>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Resenas() {
  return (
    <section id="resenas" className="bg-secondary py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Reseñas" title="Lo que dicen nuestros clientes" />
        <div className="grid gap-6 md:grid-cols-3">
          {RESENAS.map((r) => (
            <figure key={r.nombre} className="flex flex-col rounded-2xl bg-card p-7 shadow-card">
              <div className="mb-4 flex gap-1 text-primary" aria-label="5 de 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}
              </div>
              <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-foreground">“{r.texto}”</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-secondary-foreground">
                {r.nombre} <span className="font-normal text-muted-foreground">· {r.tema}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Ubicacion() {
  return (
    <section id="ubicacion" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <Heading kicker="Ubicación y horarios" title="Visítanos en Zapopan" />
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-card p-7 shadow-card">
            <MapPin className="mb-3 size-6 text-primary" />
            <h3 className="font-serif text-lg font-semibold">Dirección</h3>
            <p className="mt-2 text-muted-foreground">{DIRECCION}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} mt-5`}>
              <Navigation className="size-4" /> Cómo llegar en Google Maps
            </a>
          </div>
          <div className="rounded-2xl bg-card p-7 shadow-card">
            <Clock className="mb-3 size-6 text-primary" />
            <h3 className="font-serif text-lg font-semibold">Horarios</h3>
            <dl className="mt-2 divide-y divide-border">
              {HORARIOS.map((h) => (
                <div key={h.dia} className="flex justify-between gap-3 py-2 text-sm">
                  <dt className="text-foreground">{h.dia}</dt>
                  <dd className="text-right text-muted-foreground">{h.hora}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-2xl bg-card p-7 shadow-card">
            <Phone className="mb-3 size-6 text-primary" />
            <h3 className="font-serif text-lg font-semibold">Teléfono</h3>
            <a href="tel:3310464240" className="mt-2 block font-serif text-2xl font-bold text-foreground hover:text-primary">33 1046 4240</a>
            <p className="mt-2 text-sm text-muted-foreground">Consumo en el lugar, para llevar y envío a domicilio.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-espresso text-espresso-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-2">
        <div>
          <p className="font-serif text-2xl font-bold text-background">Cálamo<span className="text-primary">.</span></p>
          <p className="mt-3 max-w-sm text-sm opacity-80">Cafetería de especialidad · {DIRECCION}</p>
          <a href="tel:3310464240" className="mt-2 inline-block text-sm hover:text-primary">Tel. 33 1046 4240</a>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <img src="/escudo-cucei.png" alt="Escudo CUCEI" className="h-[65px] w-auto shrink-0 self-start rounded-[10px] bg-[#FFFFFF] p-2" loading="lazy" />
          <ul className="space-y-1 text-sm">
            <li><strong className="text-background">Alumno:</strong> Plascencia Gutierrez Irving Yosef</li>
            <li><strong className="text-background">Materia:</strong> Desarrollo de Aplicaciones Web en la Nube y Móviles</li>
            <li><strong className="text-background">Profesor:</strong> Zeus Emanuel Gutiérrez Cobián</li>
            <li><strong className="text-background">Calendario:</strong> 2026B</li>
            <li><strong className="text-background">Institución:</strong> CUCEI - Universidad de Guadalajara</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-espresso-foreground/15 py-5 text-center text-xs opacity-70">© 2026 Cálamo Cafetería de Especialidad</p>
    </footer>
  );
}
