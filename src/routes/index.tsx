import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, Star, Heart, MapPin, Calendar, ArrowRight, Play, Cloud, Quote, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { Faq } from "@/components/Faq";
import { useFavorites } from "@/lib/favorites";

import hero from "@/assets/hero-floripa.jpg";
import jurere from "@/assets/praia-jurere.jpg";
import lagoa from "@/assets/praia-lagoa.jpg";
import mole from "@/assets/praia-mole.jpg";
import campeche from "@/assets/praia-campeche.jpg";
import santo from "@/assets/santo-antonio.jpg";
import barra from "@/assets/barra-lagoa.jpg";
import resort from "@/assets/hospedagem-resort.jpg";
import frutos from "@/assets/gastronomia-frutos.jpg";
import bar from "@/assets/gastronomia-bar.jpg";
import cafe from "@/assets/gastronomia-cafe.jpg";
import festival from "@/assets/evento-festival.jpg";
import noturna from "@/assets/vida-noturna.jpg";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import g5 from "@/assets/gallery-5.jpg";
import g6 from "@/assets/gallery-6.jpg";
import g7 from "@/assets/gallery-7.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VisitFloripa — Descubra a Ilha da Magia" },
      { name: "description", content: "Praias paradisíacas, gastronomia, hospedagem e eventos em Florianópolis. Planeje sua viagem perfeita." },
      { property: "og:title", content: "VisitFloripa — Descubra a Ilha da Magia" },
      { property: "og:description", content: "Sua porta de entrada para Florianópolis." },
    ],
  }),
  component: HomePage,
});

const DESTINOS = [
  {
    id: "jurere", nome: "Jurerê Internacional", img: jurere, rating: 4.9,
    desc: "Praia de águas calmas e badalada vida noturna.",
    resenha: "Jurerê Internacional é o cartão-postal sofisticado de Florianópolis. Suas areias claras e o mar morno e calmo da baía norte fazem dela perfeita para famílias durante o dia. À noite, o bairro se transforma: beach clubs renomados como P12 e Café de la Musique recebem DJs internacionais e atraem um público estiloso. As mansões à beira-mar, restaurantes premiados e a estrutura impecável criam uma atmosfera de luxo casual difícil de encontrar em outro lugar do Brasil.",
  },
  {
    id: "lagoa", nome: "Lagoa da Conceição", img: lagoa, rating: 4.8,
    desc: "Lagoa cercada por dunas, gastronomia e cultura.",
    resenha: "A Lagoa da Conceição é o coração boêmio da Ilha. Cercada por morros e dunas brancas, oferece esportes aquáticos como kitesurf e stand-up paddle de dia, e uma vida noturna efervescente em torno da Avenida das Rendeiras à noite. Bares com música ao vivo, restaurantes de frutos do mar e cafés charmosos se misturam à cultura açoriana das rendeiras. É o ponto de encontro perfeito entre natureza, arte e gastronomia.",
  },
  {
    id: "mole", nome: "Praia Mole", img: mole, rating: 4.7,
    desc: "Ondas perfeitas para o surf e atmosfera jovem.",
    resenha: "A Praia Mole é o templo do surf catarinense, palco de campeonatos mundiais. Suas ondas potentes e areia macia (que dá nome à praia) atraem surfistas, jovens e celebridades. Os quiosques à beira-mar servem petiscos e drinks geladíssimos enquanto o sol se põe atrás dos morros. É vibrante, descolada e um cenário cinematográfico — especialmente ao amanhecer, quando os primeiros surfistas entram na água.",
  },
  {
    id: "campeche", nome: "Praia do Campeche", img: campeche, rating: 4.8,
    desc: "Areias brancas e mar azul-turquesa imperdível.",
    resenha: "Com mais de 4 km de areia branquíssima e um mar de tons turquesa que lembra o Caribe, o Campeche é puro paraíso. A Ilha do Campeche, em frente à praia, tem inscrições rupestres milenares e visitação controlada — um passeio imperdível de barco. A região mantém um ar tranquilo, com pousadas charmosas e restaurantes pé na areia. É a escolha ideal para quem busca beleza natural intocada sem abrir mão do conforto.",
  },
  {
    id: "santo", nome: "Santo Antônio de Lisboa", img: santo, rating: 4.6,
    desc: "Vila histórica açoriana com pôr do sol mágico.",
    resenha: "Santo Antônio de Lisboa preserva a alma açoriana de Florianópolis. Suas casinhas coloniais coloridas, a Igreja Matriz do século XVIII e o calçadão à beira-mar formam um dos pôres do sol mais fotografados do Brasil. A vila é referência gastronômica: restaurantes especializados em ostras, mariscos e pratos típicos como a sequência de camarão. Caminhar por suas ruas de pedra é viajar no tempo enquanto degusta o melhor da culinária da ilha.",
  },
  {
    id: "barra", nome: "Barra da Lagoa", img: barra, rating: 4.7,
    desc: "Vila de pescadores com águas tranquilas.",
    resenha: "A Barra da Lagoa mantém o charme autêntico de uma vila de pescadores. O canal que liga a Lagoa da Conceição ao mar é cenário de barcos coloridos e crianças pulando da ponte. A piscina natural formada pelos costões é perfeita para famílias com crianças pequenas. Pousadas aconchegantes, escolas de surf e restaurantes simples com peixes fresquíssimos fazem desse bairro o equilíbrio perfeito entre tradição local e descoberta turística.",
  },
];

const DEPOIMENTOS = [
  { nome: "Mariana Souza", local: "São Paulo", txt: "A viagem mais incrível que já fiz. Floripa é mágica em cada esquina!", rating: 5 },
  { nome: "Lucas Fernandes", local: "Buenos Aires", txt: "Praias paradisíacas, comida sensacional e gente acolhedora. Voltarei!", rating: 5 },
  { nome: "Sophie Laurent", local: "Paris", txt: "Une expérience inoubliable. O pôr do sol em Santo Antônio é único.", rating: 5 },
];

const PACOTES = [
  { titulo: "Floripa Essencial", dias: "4 dias / 3 noites", preco: "R$ 1.890", inclui: ["Hotel 4★", "Café da manhã", "City tour"] },
  { titulo: "Praias do Sul", dias: "5 dias / 4 noites", preco: "R$ 2.450", inclui: ["Pousada beira-mar", "Passeio de barco", "Trilha guiada"] },
  { titulo: "Floripa Premium", dias: "7 dias / 6 noites", preco: "R$ 4.290", inclui: ["Resort 5★", "Tudo incluso", "Spa e passeios"] },
];

const GALERIA = [g1, g2, g3, g4, g5, g6, g7];

function HomePage() {
  const { has, toggle } = useFavorites();
  const [q, setQ] = useState("");
  const [count, setCount] = useState(0);
  const [openDestino, setOpenDestino] = useState<typeof DESTINOS[number] | null>(null);

  // visitor counter animation
  useEffect(() => {
    let f = 0; const target = 12847;
    const id = setInterval(() => {
      f += Math.ceil(target / 80);
      if (f >= target) { f = target; clearInterval(id); }
      setCount(f);
    }, 30);
    return () => clearInterval(id);
  }, []);

  const filtered = DESTINOS.filter((d) => d.nome.toLowerCase().includes(q.toLowerCase()));

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src={hero}
          alt="Florianópolis vista aérea"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover scale-110 animate-[fade-in_1.2s_ease-out]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-background" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[oklch(0.20_0.10_230/0.55)] via-transparent to-[oklch(0.50_0.15_185/0.35)]" />

        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center text-white pt-24 pb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium tracking-wide uppercase">
            <span className="h-2 w-2 rounded-full bg-aqua animate-pulse" /> Ilha da Magia · Brasil
          </span>
          <h1 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] drop-shadow-lg">
            Descubra <span className="text-gradient bg-gradient-to-r from-aqua to-white">Florianópolis</span> como nunca antes
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-white/85 max-w-2xl mx-auto">
            42 praias, lagoas, dunas e gastronomia premiada. Sua próxima viagem inesquecível começa aqui.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-10 max-w-2xl mx-auto glass-strong rounded-full p-2 flex items-center gap-2 shadow-glow"
          >
            <Search className="h-5 w-5 ml-3 text-foreground/60" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Para onde vamos? Praias, hotéis, restaurantes…"
              className="flex-1 bg-transparent px-2 py-2 text-sm text-foreground placeholder:text-foreground/50 focus:outline-none"
            />
            <button className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
              Buscar
            </button>
          </form>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/praias" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-foreground text-sm font-semibold shadow-soft hover:scale-105 transition">
              Explorar Agora <ArrowRight className="h-4 w-4" />
            </Link>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass text-white text-sm font-semibold hover:bg-white/20 transition">
              <Play className="h-4 w-4" /> Assistir Vídeo
            </button>
          </div>

          <div className="mt-14 grid grid-cols-3 max-w-xl mx-auto gap-4 text-white/90">
            {[["42+", "Praias"], ["500+", "Hotéis"], [count.toLocaleString("pt-BR"), "Visitantes/mês"]].map(([n, l]) => (
              <div key={l} className="glass rounded-2xl p-4">
                <div className="font-display text-2xl font-bold">{n}</div>
                <div className="text-xs uppercase tracking-wide opacity-80">{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* weather widget */}
        <div className="absolute top-24 right-6 hidden md:flex glass-strong rounded-2xl p-4 shadow-soft items-center gap-3 z-10 animate-[fade-up_1s_ease-out]">
          <Cloud className="h-8 w-8 text-aqua" />
          <div>
            <div className="text-xs text-foreground/70">Florianópolis agora</div>
            <div className="font-display text-2xl font-bold">28°C</div>
            <div className="text-[11px] text-foreground/60">Ensolarado · vento 12 km/h</div>
          </div>
        </div>
      </section>

      {/* DESTINOS POPULARES */}
      <Section
        eyebrow="Destinos Populares"
        title="Lugares que vão te conquistar"
        subtitle="Os recantos mais amados da Ilha, escolhidos pelos viajantes."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(q ? filtered : DESTINOS).map((d, i) => (
            <Reveal key={d.id} delay={i * 60}>
              <article
                onClick={() => setOpenDestino(d)}
                className="card-hover group relative rounded-3xl overflow-hidden bg-card border border-border shadow-soft cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={d.img} alt={d.nome} loading="lazy" width={1024} height={768}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); toggle(d.id); }}
                  aria-label="Favoritar"
                  className="absolute top-4 right-4 h-10 w-10 grid place-items-center rounded-full glass-strong hover:scale-110 transition"
                >
                  <Heart className={`h-4 w-4 ${has(d.id) ? "fill-destructive text-destructive" : ""}`} />
                </button>
                <div className="absolute bottom-[88px] left-4 px-3 py-1 rounded-full glass-strong text-xs font-medium opacity-0 group-hover:opacity-100 transition">
                  Ler resenha →
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-semibold">{d.nome}</h3>
                    <span className="inline-flex items-center gap-1 text-sm">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {d.rating}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* PACOTES */}
      <Section
        eyebrow="Pacotes Turísticos"
        title="Experiências completas"
        subtitle="Hospedagem, passeios e gastronomia em ofertas pensadas para você."
        tone="sand"
      >
        <div className="grid md:grid-cols-3 gap-6">
          {PACOTES.map((p, i) => (
            <Reveal key={p.titulo} delay={i * 80}>
              <div className="card-hover relative rounded-3xl p-8 bg-card border border-border shadow-soft overflow-hidden">
                <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-hero-gradient opacity-20 blur-3xl" />
                <div className="relative">
                  <div className="text-xs uppercase tracking-wider text-primary font-medium">{p.dias}</div>
                  <h3 className="mt-2 font-display text-2xl font-bold">{p.titulo}</h3>
                  <div className="mt-4 font-display text-4xl font-bold text-gradient">{p.preco}</div>
                  <p className="text-xs text-muted-foreground mt-1">por pessoa · em até 12x</p>
                  <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                    {p.inclui.map((x) => <li key={x} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> {x}</li>)}
                  </ul>
                  <button className="mt-6 w-full py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">Reservar</button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* DEPOIMENTOS */}
      <Section eyebrow="Depoimentos" title="O que dizem os viajantes">
        <div className="grid md:grid-cols-3 gap-6">
          {DEPOIMENTOS.map((d, i) => (
            <Reveal key={d.nome} delay={i * 80}>
              <div className="card-hover rounded-3xl p-7 bg-card border border-border shadow-soft">
                <Quote className="h-7 w-7 text-primary/40" />
                <p className="mt-3 text-sm leading-relaxed">{d.txt}</p>
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-sm">{d.nome}</div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {d.local}</div>
                  </div>
                  <div className="flex">
                    {Array.from({ length: d.rating }).map((_, j) => <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* GALERIA */}
      <Section eyebrow="Galeria" title="A Ilha em imagens" tone="sand">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {GALERIA.map((src, i) => (
            <Reveal key={i} delay={i * 40} className={i % 5 === 0 ? "col-span-2 row-span-2" : ""}>
              <div className="group relative overflow-hidden rounded-2xl aspect-square shadow-soft">
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* EVENTOS TIMELINE */}
      <Section eyebrow="Agenda" title="Eventos em Florianópolis">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <img src={festival} alt="Festival" loading="lazy" className="rounded-3xl shadow-glow w-full object-cover aspect-[4/3]" />
          </Reveal>
          <Reveal delay={120}>
            <ol className="relative border-l-2 border-primary/30 pl-6 space-y-7">
              {[
                { d: "12 Dez", t: "Floripa Music Festival", p: "Praia de Jurerê" },
                { d: "20 Dez", t: "Festival Gastronômico", p: "Centro Histórico" },
                { d: "31 Dez", t: "Réveillon na Praia", p: "Jurerê Internacional" },
                { d: "15 Jan", t: "Open de Surf", p: "Praia Mole" },
              ].map((e) => (
                <li key={e.t} className="relative">
                  <span className="absolute -left-[34px] top-1 h-4 w-4 rounded-full bg-primary ring-4 ring-background" />
                  <div className="text-xs font-semibold text-primary inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {e.d}</div>
                  <div className="font-display text-lg font-semibold mt-1">{e.t}</div>
                  <div className="text-sm text-muted-foreground">{e.p}</div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Faq />

      {/* CTA */}
      <section className="mt-24 mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl p-10 md:p-16 bg-hero-gradient text-primary-foreground shadow-glow">
            <img src={noturna} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25 mix-blend-overlay" />
            <div className="relative max-w-2xl">
              <h2 className="font-display text-3xl md:text-5xl font-bold">Pronto para viver a Ilha da Magia?</h2>
              <p className="mt-4 text-primary-foreground/90">Crie sua conta e salve seus destinos favoritos.</p>
              <Link to="/cadastro" className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-foreground text-sm font-semibold hover:scale-105 transition">
                Começar agora <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
      {/* RESENHA MODAL */}
      {openDestino && (
        <div
          onClick={() => setOpenDestino(null)}
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-[fade-in_0.2s_ease-out]"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-card text-card-foreground rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-glow border border-border"
          >
            <button
              onClick={() => setOpenDestino(null)}
              aria-label="Fechar"
              className="absolute top-4 right-4 z-10 h-10 w-10 grid place-items-center rounded-full glass-strong hover:scale-110 transition"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="aspect-[16/9] overflow-hidden rounded-t-3xl">
              <img src={openDestino.img} alt={openDestino.nome} className="h-full w-full object-cover" />
            </div>
            <div className="p-7 md:p-9">
              <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">Resenha</div>
              <div className="mt-2 flex items-center justify-between gap-4">
                <h3 className="font-display text-2xl md:text-3xl font-bold">{openDestino.nome}</h3>
                <span className="inline-flex items-center gap-1 text-sm shrink-0">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" /> {openDestino.rating}
                </span>
              </div>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{openDestino.resenha}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  onClick={() => { toggle(openDestino.id); }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium hover:opacity-90 transition"
                >
                  <Heart className={`h-4 w-4 ${has(openDestino.id) ? "fill-destructive text-destructive" : ""}`} />
                  {has(openDestino.id) ? "Favoritado" : "Favoritar"}
                </button>
                <Link
                  to="/praias"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition"
                >
                  Ver todas as praias <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Section({
  eyebrow, title, subtitle, children, tone,
}: { eyebrow: string; title: string; subtitle?: string; children: React.ReactNode; tone?: "sand" }) {
  return (
    <section className={`py-20 md:py-28 ${tone === "sand" ? "bg-secondary/40" : ""}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">{eyebrow}</div>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold">{title}</h2>
            {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
