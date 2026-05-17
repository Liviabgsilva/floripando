import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Lock, User, ArrowRight } from "lucide-react";
import { Field } from "./login";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import hero from "@/assets/hero-floripa.jpg";

export const Route = createFileRoute("/cadastro")({
  head: () => ({ meta: [{ title: "Criar conta — VisitFloripa" }] }),
  component: CadastroPage,
});

function CadastroPage() {
  const nav = useNavigate();
  const [f, setF] = useState({ nome: "", email: "", senha: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (f.senha.length < 6) return toast.error("A senha precisa ter pelo menos 6 caracteres");
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: f.email,
      password: f.senha,
      options: {
        emailRedirectTo: `${window.location.origin}/perfil`,
        data: { display_name: f.nome },
      },
    });
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Conta criada! Bem-vindo(a) à Ilha da Magia 🌊");
    nav({ to: "/perfil" });
  };

  return (
    <section className="relative min-h-screen pt-16 flex items-center">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-[oklch(0.20_0.10_230/0.6)]" />
      <div className="relative mx-auto w-full max-w-md px-4 py-12">
        <div className="glass-strong rounded-3xl p-8 shadow-glow">
          <h1 className="font-display text-3xl font-bold text-center">Criar conta</h1>
          <p className="text-center text-sm text-foreground/70 mt-2">Comece a planejar sua viagem</p>
          <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
            <Field icon={<User className="h-4 w-4" />} type="text" placeholder="Nome completo" value={f.nome} onChange={(v) => setF({ ...f, nome: v })} />
            <Field icon={<Mail className="h-4 w-4" />} type="email" placeholder="E-mail" value={f.email} onChange={(v) => setF({ ...f, email: v })} />
            <Field icon={<Lock className="h-4 w-4" />} type="password" placeholder="Senha (mín. 6 caracteres)" value={f.senha} onChange={(v) => setF({ ...f, senha: v })} />
            <button disabled={loading} className="w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 disabled:opacity-60 transition inline-flex items-center justify-center gap-2">
              {loading ? "Criando..." : <>Cadastrar <ArrowRight className="h-4 w-4" /></>}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-foreground/70">
            Já tem conta? <Link to="/login" className="text-primary font-medium hover:underline">Entrar</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
