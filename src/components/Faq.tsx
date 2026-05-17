import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQ = [
  {
    q: "Qual é a melhor época para visitar Florianópolis?",
    a: "O verão (dezembro a março) concentra a alta temporada, com temperaturas médias entre 24°C e 28°C e máximas que ultrapassam 30°C. O outono e a primavera oferecem clima ameno e menor movimento nas praias.",
    fonte: { nome: "INMET — Normais Climatológicas (Florianópolis)", url: "https://portal.inmet.gov.br/normais" },
  },
  {
    q: "Preciso de carro para conhecer a ilha?",
    a: "É recomendado. A Ilha de Santa Catarina possui cerca de 424 km² e mais de 40 praias distribuídas ao longo do território, o que torna o deslocamento entre regiões mais prático com veículo próprio ou aplicativos.",
    fonte: { nome: "IBGE — Cidades e Estados (Florianópolis/SC)", url: "https://www.ibge.gov.br/cidades-e-estados/sc/florianopolis.html" },
  },
  {
    q: "Quais são as praias mais conhecidas?",
    a: "Jurerê Internacional, Praia Mole, Joaquina, Campeche e Lagoa da Conceição estão entre os destinos mais procurados, segundo o portal oficial de turismo da cidade.",
    fonte: { nome: "Floripa Convention & Visitors Bureau", url: "https://www.floripaconvention.com.br/" },
  },
  {
    q: "É seguro visitar Florianópolis?",
    a: "Florianópolis aparece de forma recorrente entre as capitais brasileiras com melhores indicadores de qualidade de vida e segurança no Atlas do Desenvolvimento Humano e em rankings do IBGE. Recomenda-se atenção comum a pertences em áreas turísticas movimentadas.",
    fonte: { nome: "PNUD — Atlas do Desenvolvimento Humano no Brasil", url: "http://www.atlasbrasil.org.br/" },
  },
  {
    q: "Qual aeroporto serve a cidade?",
    a: "O Aeroporto Internacional Hercílio Luz (FLN), administrado pela Zurich Airport Brasil, opera voos domésticos e internacionais e fica a aproximadamente 12 km do centro de Florianópolis.",
    fonte: { nome: "Floripa Airport — Zurich Airport Brasil", url: "https://www.floripa-airport.com/" },
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-20 md:py-28 mx-auto max-w-4xl px-4">
      <Reveal>
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Perguntas Frequentes</div>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">Tudo que você precisa saber</h2>
        </div>
      </Reveal>
      <div className="space-y-3">
        {FAQ.map((item, i) => (
          <Reveal key={i} delay={i * 50}>
            <div className="rounded-2xl bg-card border border-border shadow-soft overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-medium">{item.q}</span>
                <ChevronDown className={`h-5 w-5 text-primary transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-muted-foreground animate-[fade-in_.25s_ease-out] space-y-3">
                  <p>{item.a}</p>
                  <a
                    href={item.fonte.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    Fonte: {item.fonte.nome} ↗
                  </a>
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
