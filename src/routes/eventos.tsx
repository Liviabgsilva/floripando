import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Calendar, MapPin } from "lucide-react";
import { PageHero } from "./praias";
import festival from "@/assets/evento-festival.jpg";

export const Route = createFileRoute("/eventos")({
  head: () => ({
    meta: [
      { title: "Eventos em Florianópolis — VisitFloripa" },
      { name: "description", content: "Festivais, shows e eventos culturais em Florianópolis." },
    ],
  }),
  component: EventosPage,
});

const EVENTOS = [
  { d: "12 Dez", t: "Floripa Music Festival", p: "Praia de Jurerê", cat: "Música" },
  { d: "20 Dez", t: "Festival Gastronômico de Inverno", p: "Centro Histórico", cat: "Gastronomia" },
  { d: "31 Dez", t: "Réveillon Premium", p: "Jurerê Internacional", cat: "Festas" },
  { d: "15 Jan", t: "Open de Surf Catarinense", p: "Praia Mole", cat: "Esporte" },
  { d: "02 Fev", t: "Carnaval na Ilha", p: "Toda a cidade", cat: "Cultural" },
  { d: "20 Mar", t: "Floripa Wine & Sunset", p: "Santo Antônio", cat: "Gastronomia" },
];

function EventosPage() {
  return (
    <>
      <PageHero title="Eventos" subtitle="Agenda da Ilha da Magia" img={festival} />
      <section className="py-14 mx-auto max-w-5xl px-4">
        <ol className="relative border-l-2 border-primary/30 pl-8 space-y-10">
          {EVENTOS.map((e, i) => (
            <Reveal key={e.t} delay={i * 60}>
              <li className="relative">
                <span className="absolute -left-[42px] top-1 h-5 w-5 rounded-full bg-primary ring-4 ring-background shadow-glow" />
                <div className="card-hover rounded-3xl bg-card border border-border shadow-soft p-6 grid md:grid-cols-[120px_1fr] gap-5 items-center">
                  <div className="text-center md:border-r md:border-border md:pr-5">
                    <div className="font-display text-3xl font-bold text-gradient">{e.d.split(" ")[0]}</div>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{e.d.split(" ")[1]}</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-primary font-semibold">{e.cat}</div>
                    <h3 className="font-display text-xl font-semibold mt-1">{e.t}</h3>
                    <div className="mt-2 text-sm text-muted-foreground inline-flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5" /> {e.p} · <Calendar className="h-3.5 w-3.5" /> {e.d}
                    </div>
                  </div>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>
    </>
  );
}
