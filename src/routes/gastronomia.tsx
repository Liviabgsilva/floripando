import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Star, Clock, DollarSign } from "lucide-react";
import { PageHero } from "./praias";
import frutos from "@/assets/gastronomia-frutos.jpg";
import bar from "@/assets/gastronomia-bar.jpg";
import cafe from "@/assets/gastronomia-cafe.jpg";

export const Route = createFileRoute("/gastronomia")({
  head: () => ({
    meta: [
      { title: "Gastronomia em Florianópolis — VisitFloripa" },
      { name: "description", content: "Restaurantes, frutos do mar, cafés e bares na Ilha da Magia." },
    ],
  }),
  component: GastronomiaPage,
});

const ITEMS = [
  { nome: "Ostradamus", img: frutos, tipo: "Frutos do mar", preco: "$$$", nota: 4.9, horario: "12h–23h" },
  { nome: "Café da Vila", img: cafe, tipo: "Café e brunch", preco: "$$", nota: 4.7, horario: "08h–19h" },
  { nome: "Bar do Arante", img: bar, tipo: "Bar tradicional", preco: "$$", nota: 4.6, horario: "16h–01h" },
  { nome: "Marisqueira do Costa", img: frutos, tipo: "Frutos do mar", preco: "$$", nota: 4.5, horario: "11h–22h" },
  { nome: "Sunset Beach Club", img: bar, tipo: "Bar de praia", preco: "$$$", nota: 4.8, horario: "10h–02h" },
  { nome: "Padaria Lagoa", img: cafe, tipo: "Padaria artesanal", preco: "$", nota: 4.6, horario: "07h–20h" },
];

function GastronomiaPage() {
  return (
    <>
      <PageHero title="Gastronomia" subtitle="Sabores que contam histórias" img={frutos} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((r, i) => (
            <Reveal key={r.nome + i} delay={i * 60}>
              <article className="card-hover rounded-3xl overflow-hidden bg-card border border-border shadow-soft group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={r.img} alt={r.nome} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold">{r.nome}</h3>
                    <span className="inline-flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {r.nota}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">{r.tipo}</div>
                  <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {r.horario}</span>
                    <span className="inline-flex items-center gap-1"><DollarSign className="h-3.5 w-3.5" /> {r.preco}</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
