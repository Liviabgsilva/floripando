import { createFileRoute } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { PageHero } from "./praias";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { z } from "zod";
import lagoa from "@/assets/praia-lagoa.jpg";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — VisitFloripa" },
      { name: "description", content: "Fale conosco para planejar sua viagem a Florianópolis." },
    ],
  }),
  component: ContatoPage,
});

const schema = z.object({
  nome: z.string().trim().min(2, "Nome muito curto").max(80),
  email: z.string().trim().email("E-mail inválido").max(120),
  msg: z.string().trim().min(10, "Mensagem muito curta").max(1000),
});

function ContatoPage() {
  const [form, setForm] = useState({ nome: "", email: "", msg: "" });
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const r = schema.safeParse(form);
    if (!r.success) { setErr(r.error.issues[0]?.message || "Erro"); return; }
    setErr(null); setOk(true); setForm({ nome: "", email: "", msg: "" });
  };

  return (
    <>
      <PageHero title="Contato" subtitle="Estamos aqui para ajudar sua viagem" img={lagoa} />
      <section className="py-14 mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10">
        <Reveal>
          <form onSubmit={submit} className="rounded-3xl bg-card border border-border shadow-soft p-8 space-y-4">
            <h2 className="font-display text-2xl font-bold">Envie sua mensagem</h2>
            <div className="grid gap-1.5">
              <label className="text-sm font-medium">Nome</label>
              <input value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })}
                className="px-4 py-2.5 rounded-xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="grid gap-1.5">
              <label className="text-sm font-medium">E-mail</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="px-4 py-2.5 rounded-xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="grid gap-1.5">
              <label className="text-sm font-medium">Mensagem</label>
              <textarea rows={5} value={form.msg} onChange={(e) => setForm({ ...form, msg: e.target.value })}
                className="px-4 py-2.5 rounded-xl bg-background border border-input focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
            </div>
            {err && <p className="text-sm text-destructive">{err}</p>}
            {ok && <p className="text-sm text-primary">Mensagem enviada! Em breve responderemos.</p>}
            <button className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
              <Send className="h-4 w-4" /> Enviar
            </button>
          </form>
        </Reveal>

        <Reveal delay={120}>
          <div className="space-y-4">
            <div className="rounded-3xl bg-card border border-border shadow-soft p-6 space-y-3">
              <Info icon={<MapPin className="h-4 w-4" />} l="Centro, Florianópolis – SC" />
              <Info icon={<Phone className="h-4 w-4" />} l="+55 (48) 99999-0000" />
              <Info icon={<Mail className="h-4 w-4" />} l="ola@visitfloripa.com" />
            </div>
            <div className="rounded-3xl overflow-hidden border border-border shadow-soft aspect-[4/3]">
              <iframe title="Mapa" src="https://www.google.com/maps?q=Florian%C3%B3polis,SC&output=embed" className="w-full h-full" loading="lazy" />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function Info({ icon, l }: { icon: React.ReactNode; l: string }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="h-9 w-9 grid place-items-center rounded-full bg-primary/10 text-primary">{icon}</span>
      {l}
    </div>
  );
}
