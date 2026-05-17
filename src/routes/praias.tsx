import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { useFavorites } from "@/lib/favorites";
import { useState } from "react";
import { Heart, Star, MapPin, Thermometer } from "lucide-react";
import jurere from "@/assets/praia-jurere.jpg";
import lagoa from "@/assets/praia-lagoa.jpg";
import mole from "@/assets/praia-mole.jpg";
import campeche from "@/assets/praia-campeche.jpg";
import barra from "@/assets/barra-lagoa.jpg";
import santo from "@/assets/santo-antonio.jpg";

export const Route = createFileRoute("/praias")({
  head: () => ({
    meta: [
      { title: "Praias de Florianópolis — VisitFloripa" },
      { name: "description", content: "Conheça as melhores praias de Florianópolis: Jurerê, Mole, Campeche, Lagoa e mais." },
      { property: "og:title", content: "Praias de Florianópolis" },
    ],
  }),
  component: PraiasPage,
});

const PRAIAS = [
  { id: "jurere", nome: "Jurerê Internacional", img: jurere, rating: 4.9, temp: 27, dist: "18 km", tags: ["familia", "noturna", "calmas"] },
  { id: "mole", nome: "Praia Mole", img: mole, rating: 4.7, temp: 25, dist: "14 km", tags: ["surf", "noturna"] },
  { id: "campeche", nome: "Campeche", img: campeche, rating: 4.8, temp: 26, dist: "20 km", tags: ["surf", "trilhas"] },
  { id: "lagoa", nome: "Lagoa da Conceição", img: lagoa, rating: 4.8, temp: 26, dist: "12 km", tags: ["calmas", "familia"] },
  { id: "barra", nome: "Barra da Lagoa", img: barra, rating: 4.6, temp: 26, dist: "16 km", tags: ["familia", "calmas"] },
  { id: "santo", nome: "Santo Antônio", img: santo, rating: 4.5, temp: 25, dist: "10 km", tags: ["familia", "trilhas"] },
];

const FILTROS = [
  { k: "all", l: "Todas" },
  { k: "surf", l: "Surf" },
  { k: "familia", l: "Família" },
  { k: "noturna", l: "Vida Noturna" },
  { k: "trilhas", l: "Trilhas" },
  { k: "calmas", l: "Águas Calmas" },
];

function PraiasPage() {
  const [f, setF] = useState("all");
  const [q, setQ] = useState("");
  const { has, toggle } = useFavorites();

  const list = PRAIAS.filter((p) =>
    (f === "all" || p.tags.includes(f)) &&
    p.nome.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <PageHero title="Praias" subtitle="42 praias para todos os estilos" img={mole} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {FILTROS.map((x) => (
              <button key={x.k} onClick={() => setF(x.k)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  f === x.k ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70"
                }`}>{x.l}</button>
            ))}
          </div>
          <input
            value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar praia…"
            className="px-4 py-2 rounded-full bg-secondary border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring md:w-72"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 60}>
              <article className="card-hover relative rounded-3xl overflow-hidden bg-card border border-border shadow-soft group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={p.img} alt={p.nome} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <button onClick={() => toggle(p.id)} aria-label="Favoritar"
                  className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full glass-strong hover:scale-110 transition">
                  <Heart className={`h-4 w-4 ${has(p.id) ? "fill-destructive text-destructive" : ""}`} />
                </button>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{p.nome}</h3>
                    <span className="inline-flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {p.rating}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Thermometer className="h-3.5 w-3.5" /> {p.temp}°C</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {p.dist} do centro</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <span key={t} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-secondary">{t}</span>)}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        {list.length === 0 && <p className="text-center py-16 text-muted-foreground">Nenhuma praia encontrada.</p>}
      </section>

      {/* MAPA */}
      <section className="mx-auto max-w-7xl px-4 pb-20">
        <h2 className="font-display text-3xl font-bold mb-6">Mapa</h2>
        <div className="rounded-3xl overflow-hidden shadow-soft border border-border aspect-[16/9]">
          <iframe
            title="Mapa Florianópolis"
            src="https://www.google.com/maps?q=Florian%C3%B3polis,SC&output=embed"
            className="w-full h-full"
            loading="lazy"
          />
        </div>
      </section>
    </>
  );
}

export function PageHero({ title, subtitle, img }: { title: string; subtitle: string; img: string }) {
  return (
    <section className="relative h-[55vh] min-h-[380px] flex items-end overflow-hidden">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/30" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-12 text-white">
        <div className="text-xs uppercase tracking-[0.25em] opacity-80">VisitFloripa</div>
        <h1 className="mt-2 font-display text-5xl md:text-6xl font-bold">{title}</h1>
        <p className="mt-3 text-white/85 max-w-xl">{subtitle}</p>
      </div>
    </section>
  );
}
