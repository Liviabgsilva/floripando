import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Waves, Utensils, Music, Camera, Mountain, Sailboat } from "lucide-react";
import { PageHero } from "./praias";
import campeche from "@/assets/praia-campeche.jpg";

export const Route = createFileRoute("/o-que-fazer")({
  head: () => ({
    meta: [
      { title: "O que Fazer em Florianópolis — VisitFloripa" },
      { name: "description", content: "Atividades, passeios e experiências imperdíveis em Floripa." },
    ],
  }),
  component: OQueFazerPage,
});

const CATS = [
  { icon: Waves, t: "Praias", d: "42 praias para todos os gostos.", to: "/praias" as const },
  { icon: Utensils, t: "Gastronomia", d: "Sabores açorianos e frutos do mar.", to: "/gastronomia" as const },
  { icon: Music, t: "Vida Noturna", d: "Beach clubs e baladas inesquecíveis.", to: "/vida-noturna" as const },
  { icon: Camera, t: "Eventos", d: "Festivais, shows e cultura.", to: "/eventos" as const },
  { icon: Mountain, t: "Trilhas", d: "Lagoinha do Leste e Morro da Cruz.", to: "/praias" as const },
  { icon: Sailboat, t: "Passeios", d: "De barco, escuna e até parapente.", to: "/eventos" as const },
];

function OQueFazerPage() {
  return (
    <>
      <PageHero title="O que Fazer" subtitle="Experiências para todos os estilos" img={campeche} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATS.map((c, i) => (
            <Reveal key={c.t} delay={i * 60}>
              <Link to={c.to} className="card-hover block rounded-3xl p-7 bg-card border border-border shadow-soft group">
                <span className="grid place-items-center h-14 w-14 rounded-2xl bg-hero-gradient text-primary-foreground shadow-soft group-hover:scale-110 transition">
                  <c.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{c.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.d}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
