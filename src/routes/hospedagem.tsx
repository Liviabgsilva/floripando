import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { Star, MapPin } from "lucide-react";
import { PageHero } from "./praias";
import resort from "@/assets/hospedagem-resort.jpg";
import pousada from "@/assets/hospedagem-pousada.jpg";
import hostel from "@/assets/hospedagem-hostel.jpg";

export const Route = createFileRoute("/hospedagem")({
  head: () => ({
    meta: [
      { title: "Hospedagem em Florianópolis — VisitFloripa" },
      { name: "description", content: "Resorts, pousadas e hostels selecionados em Florianópolis." },
    ],
  }),
  component: HospedagemPage,
});

const ITEMS = [
  { nome: "Costão Premium Resort", img: resort, nota: 4.9, preco: "R$ 890", local: "Jurerê", servicos: ["Spa", "Piscina infinita", "Café da manhã"] },
  { nome: "Pousada Vista Mar", img: pousada, nota: 4.7, preco: "R$ 420", local: "Praia Mole", servicos: ["Café incluso", "Wi-Fi", "Estacionamento"] },
  { nome: "Surf House Hostel", img: hostel, nota: 4.6, preco: "R$ 120", local: "Lagoa", servicos: ["Aulas de surf", "Cozinha", "Lounge"] },
  { nome: "Boutique Lagoa Hotel", img: pousada, nota: 4.8, preco: "R$ 560", local: "Lagoa", servicos: ["Bar", "Spa", "Vista lagoa"] },
  { nome: "Praia Mole Resort", img: resort, nota: 4.7, preco: "R$ 720", local: "Praia Mole", servicos: ["Pé na areia", "Restaurante", "Piscina"] },
  { nome: "Tropical Hostel Floripa", img: hostel, nota: 4.4, preco: "R$ 95", local: "Centro", servicos: ["Café", "Bar", "Tour grátis"] },
];

function HospedagemPage() {
  return (
    <>
      <PageHero title="Hospedagem" subtitle="Onde ficar com conforto e estilo" img={resort} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ITEMS.map((h, i) => (
            <Reveal key={h.nome + i} delay={i * 60}>
              <article className="card-hover rounded-3xl overflow-hidden bg-card border border-border shadow-soft group">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={h.img} alt={h.nome} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold">{h.nome}</h3>
                    <span className="inline-flex items-center gap-1 text-sm"><Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {h.nota}</span>
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {h.local}</div>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {h.servicos.map((s) => <li key={s} className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-secondary">{s}</li>)}
                  </ul>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="font-display text-2xl font-bold">{h.preco}</div>
                      <div className="text-xs text-muted-foreground">por noite</div>
                    </div>
                    <button className="px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">Reservar</button>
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
