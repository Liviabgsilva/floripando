import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Music, MapPin, Star } from "lucide-react";
import { PageHero } from "./praias";
import noturna from "@/assets/vida-noturna.jpg";
import bar from "@/assets/gastronomia-bar.jpg";

export const Route = createFileRoute("/vida-noturna")({
  head: () => ({
    meta: [
      { title: "Vida Noturna em Florianópolis — VisitFloripa" },
      { name: "description", content: "Beach clubs, baladas e bares: a noite da Ilha da Magia." },
    ],
  }),
  component: VidaNoturnaPage,
});

const ITEMS = [
  { nome: "P12 Beach Club", img: noturna, local: "Jurerê", nota: 4.9, tipo: "Beach Club" },
  { nome: "Café de la Musique", img: noturna, local: "Jurerê", nota: 4.8, tipo: "Beach Club" },
  { nome: "Pacha Floripa", img: noturna, local: "Centro", nota: 4.7, tipo: "Eletrônica" },
  { nome: "Bar do Deca", img: bar, local: "Lagoa", nota: 4.6, tipo: "Música ao vivo" },
  { nome: "El Divino", img: noturna, local: "Jurerê", nota: 4.6, tipo: "Lounge" },
  { nome: "Confraria Bar", img: bar, local: "Centro", nota: 4.5, tipo: "Bar tradicional" },
];

function VidaNoturnaPage() {
  return (
    <>
      <PageHero title="Vida Noturna" subtitle="A noite que nunca termina" img={noturna} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((v, i) => (
            <Reveal key={v.nome + i} delay={i * 60}>
              <article className="card-hover relative rounded-3xl overflow-hidden bg-card border border-border shadow-soft group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={v.img} alt={v.nome} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{v.nome}</h3>
                    <span className="inline-flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {v.nota}</span>
                  </div>
                  <div className="mt-1 text-xs flex gap-3 text-white/85">
                    <span className="inline-flex items-center gap-1"><Music className="h-3.5 w-3.5" /> {v.tipo}</span>
                    <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {v.local}</span>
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
