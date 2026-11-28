import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer, Hero, Menu, Nosotros, Resenas, Ubicacion } from "@/components/site/Sections";
import { PedidoForm } from "@/components/site/PedidoForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Cálamo Cafetería de Especialidad · Zapopan" },
      { name: "description", content: "Café de especialidad, tés, desayunos y repostería en Arcos de Guadalupe, Zapopan. Pet-friendly y Wi-Fi gratuito." },
      { property: "og:title", content: "Cálamo Cafetería de Especialidad" },
      { property: "og:description", content: "Café artesanal, ambiente tranquilo y desayunos en Arcos de Guadalupe, Zapopan." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Navbar />
      <main>
        <Hero />
        <Nosotros />
        <Menu />
        <Resenas />
        <Ubicacion />
        <PedidoForm />
      </main>
      <Footer />
    </div>
  );
}
