import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV } from "./data";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-background/95 shadow-card backdrop-blur-md" : "bg-background/70 backdrop-blur-sm"}`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Principal">
        <a href="#inicio" className="font-serif text-2xl font-bold text-foreground" onClick={() => setOpen(false)}>
          Cálamo<span className="text-primary">.</span>
        </a>
        <ul className="hidden items-center gap-7 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="text-sm font-medium text-secondary-foreground transition-colors hover:text-primary">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="rounded-lg p-2 text-foreground md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>
      {open && (
        <ul className="border-t border-border px-5 pb-4 md:hidden">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block py-3 font-medium text-foreground hover:text-primary">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
