import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import hero from "@/assets/hero-floripa.jpg";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Entrar — VisitFloripa" }] }),
  component: LoginPage,
});

function LoginPage() {
  const nav = useNavigate();
  const [form, setForm] = useState({ email: "", senha: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.senha });
    setLoading(false);
    if (error) return toast.error("E-mail ou senha inválidos");
    toast.success("Bem-vindo(a) de volta!");
    nav({ to: "/perfil" });
  };

  return (
    <section className="relative min-h-screen pt-16 flex items-center">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-[oklch(0.20_0.10_230/0.6)]" />
      <div className="relative mx-auto w-full max-w-md px-4 py-12">
        <div className="glass-strong rounded-3xl p-8 shadow-glow">
          <h1 className="font-display text-3xl font-bold text-center">Bem-vindo de volta</h1>
          <p className="text-center text-sm text-foreground/70 mt-2">Entre para continuar sua jornada</p>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Field icon={<Mail className="h-4 w-4" />} type="email" placeholder="E-mail" value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
            <Field icon={<Lock className="h-4 w-4" />} type="password" placeholder="Senha" value={form.senha} onChange={(v) => setForm({ ...form, senha: v })} />
            <button disabled={loading} className="w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-60 transition inline-flex items-center justify-center gap-2">
              {loading ? "Entrando..." : <>Entrar <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-foreground/70">
            Novo aqui? <Link to="/cadastro" className="text-primary font-medium hover:underline">Criar conta</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export function Field({ icon, type, placeholder, value, onChange }: {
  icon: React.ReactNode; type: string; placeholder: string; value: string; onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50">{icon}</span>
      <input
        type={type} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-3 rounded-xl bg-background/70 border border-input focus:outline-none focus:ring-2 focus:ring-ring text-sm"
      />
    </div>
  );
}
