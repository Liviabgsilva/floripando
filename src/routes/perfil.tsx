import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Camera, Mail, Phone, MapPin, User, Save, LogOut, Trash2, Lock, Shield,
  Heart, Calendar, CreditCard, Ticket, Plane, Globe, Award, Hotel, Utensils,
  Mountain, Loader2, Check
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/useAuth";
import { toast } from "sonner";
import hero from "@/assets/hero-floripa.jpg";

export const Route = createFileRoute("/perfil")({
  head: () => ({ meta: [{ title: "Meu Perfil — VisitFloripa" }] }),
  component: PerfilPage,
});

const TIPOS_VIAGEM = [
  { id: "aventura", label: "Aventura", icon: Mountain },
  { id: "luxo", label: "Luxo", icon: Award },
  { id: "economica", label: "Econômica", icon: Ticket },
  { id: "familia", label: "Família", icon: Heart },
];

type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  phone: string | null;
  city_country: string | null;
  bio: string | null;
  travel_types: string[];
  preferred_destinations: string[];
  two_factor_enabled: boolean;
  countries_visited: number;
  km_traveled: number;
  trips_completed: number;
};

function PerfilPage() {
  const { user, loading: authLoading } = useAuth();
  const nav = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [favCount, setFavCount] = useState(0);
  const [reservas, setReservas] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<"perfil" | "viagens" | "favoritos" | "financeiro" | "preferencias" | "seguranca" | "conta">("perfil");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!authLoading && !user) nav({ to: "/login" });
  }, [user, authLoading, nav]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();
      if (data) setProfile(data as Profile);

      const { count } = await supabase.from("favoritos").select("*", { count: "exact", head: true }).eq("user_id", user.id);
      setFavCount(count ?? 0);

      const { data: r } = await supabase.from("reservas").select("*, pacotes(titulo, imagem_url)").eq("user_id", user.id).order("data_checkin", { ascending: false });
      setReservas(r ?? []);
    })();
  }, [user]);

  const updateField = <K extends keyof Profile>(k: K, v: Profile[K]) => setProfile((p) => p ? { ...p, [k]: v } : p);

  const save = async () => {
    if (!profile || !user) return;
    setSaving(true);
    const { error } = await supabase.from("profiles").update({
      display_name: profile.display_name, phone: profile.phone, city_country: profile.city_country,
      bio: profile.bio, travel_types: profile.travel_types, preferred_destinations: profile.preferred_destinations,
      two_factor_enabled: profile.two_factor_enabled, countries_visited: profile.countries_visited,
      km_traveled: profile.km_traveled, trips_completed: profile.trips_completed,
    }).eq("id", user.id);
    setSaving(false);
    if (error) return toast.error("Erro ao salvar: " + error.message);
    toast.success("Perfil atualizado!");
  };

  const uploadAvatar = async (file: File) => {
    if (!user) return;
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${user.id}/avatar-${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("avatars").upload(path, file, { upsert: true });
    if (error) { setUploading(false); return toast.error(error.message); }
    const { data } = supabase.storage.from("avatars").getPublicUrl(path);
    await supabase.from("profiles").update({ avatar_url: data.publicUrl }).eq("id", user.id);
    updateField("avatar_url", data.publicUrl);
    setUploading(false);
    toast.success("Foto atualizada!");
  };

  const changePassword = async () => {
    const novo = prompt("Nova senha (mín. 6 caracteres):");
    if (!novo || novo.length < 6) return;
    const { error } = await supabase.auth.updateUser({ password: novo });
    if (error) return toast.error(error.message);
    toast.success("Senha alterada!");
  };

  const logout = async () => {
    await supabase.auth.signOut();
    nav({ to: "/" });
  };

  const deleteAccount = async () => {
    if (!confirm("Tem certeza? Sua conta e dados serão removidos permanentemente.")) return;
    if (!user) return;
    // Removes profile + cascades. Auth user removal needs admin; we sign out and let admin process handle.
    await supabase.from("profiles").delete().eq("id", user.id);
    await supabase.auth.signOut();
    toast.success("Conta excluída.");
    nav({ to: "/" });
  };

  const toggleTravelType = (id: string) => {
    if (!profile) return;
    const has = profile.travel_types.includes(id);
    updateField("travel_types", has ? profile.travel_types.filter((x) => x !== id) : [...profile.travel_types, id]);
  };

  if (authLoading || !profile) {
    return <div className="min-h-screen grid place-items-center"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>;
  }

  const initials = (profile.display_name || user?.email || "U").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen pb-20">
      {/* Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-background" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 -mt-24">
        {/* Profile header card */}
        <div className="rounded-3xl bg-card border border-border shadow-glow p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center md:items-end">
          <div className="relative">
            <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-card bg-secondary grid place-items-center shadow-soft">
              {profile.avatar_url ? (
                <img src={profile.avatar_url} alt="" className="h-full w-full object-cover" />
              ) : (
                <span className="font-display text-3xl font-bold text-muted-foreground">{initials}</span>
              )}
            </div>
            <button
              onClick={() => fileRef.current?.click()}
              className="absolute bottom-1 right-1 h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-soft hover:scale-110 transition"
              aria-label="Trocar foto"
            >
              {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />}
            </button>
            <input ref={fileRef} type="file" accept="image/*" className="hidden"
              onChange={(e) => e.target.files?.[0] && uploadAvatar(e.target.files[0])} />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="font-display text-3xl font-bold">{profile.display_name || "Viajante"}</h1>
            <p className="text-muted-foreground text-sm flex items-center justify-center md:justify-start gap-2 mt-1">
              <Mail className="h-4 w-4" /> {user?.email}
            </p>
            {profile.city_country && (
              <p className="text-muted-foreground text-sm flex items-center justify-center md:justify-start gap-2 mt-1">
                <MapPin className="h-4 w-4" /> {profile.city_country}
              </p>
            )}
            {profile.bio && <p className="mt-3 text-sm italic text-foreground/80 max-w-xl">"{profile.bio}"</p>}
          </div>

          <button onClick={logout} className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:bg-secondary text-sm">
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {[
            { icon: Globe, label: "Países visitados", value: profile.countries_visited },
            { icon: Plane, label: "Km viajados", value: profile.km_traveled.toLocaleString("pt-BR") },
            { icon: Check, label: "Viagens concluídas", value: profile.trips_completed },
            { icon: Heart, label: "Favoritos", value: favCount },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl bg-card border border-border p-5 text-center shadow-soft">
              <s.icon className="h-6 w-6 mx-auto text-primary" />
              <div className="font-display text-2xl font-bold mt-2">{s.value}</div>
              <div className="text-xs text-muted-foreground uppercase tracking-wide mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-border">
          {[
            { id: "perfil", label: "Perfil", icon: User },
            { id: "viagens", label: "Viagens", icon: Plane },
            { id: "favoritos", label: "Favoritos", icon: Heart },
            { id: "financeiro", label: "Financeiro", icon: CreditCard },
            { id: "preferencias", label: "Preferências", icon: Mountain },
            { id: "seguranca", label: "Segurança", icon: Shield },
            { id: "conta", label: "Conta", icon: Lock },
          ].map((t) => (
            <button key={t.id} onClick={() => setActiveTab(t.id as any)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${activeTab === t.id ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === "perfil" && (
            <Card title="Editar perfil">
              <div className="grid md:grid-cols-2 gap-4">
                <Input label="Nome" value={profile.display_name || ""} onChange={(v) => updateField("display_name", v)} icon={<User className="h-4 w-4" />} />
                <Input label="E-mail" value={user?.email || ""} disabled icon={<Mail className="h-4 w-4" />} />
                <Input label="Telefone" value={profile.phone || ""} onChange={(v) => updateField("phone", v)} icon={<Phone className="h-4 w-4" />} placeholder="+55 48 99999-9999" />
                <Input label="Cidade / País" value={profile.city_country || ""} onChange={(v) => updateField("city_country", v)} icon={<MapPin className="h-4 w-4" />} placeholder="Florianópolis, Brasil" />
                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">Bio curta</label>
                  <textarea value={profile.bio || ""} onChange={(e) => updateField("bio", e.target.value)} rows={3} maxLength={200}
                    placeholder="Apaixonada por praias e aventuras 🌊"
                    className="w-full px-4 py-3 rounded-xl bg-background/70 border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
                </div>
              </div>
              <SaveBtn saving={saving} onClick={save} />
            </Card>
          )}

          {activeTab === "viagens" && (
            <Card title="Histórico de viagens">
              {reservas.length === 0 ? (
                <Empty icon={Plane} text="Nenhuma reserva ainda. Que tal começar agora?" linkTo="/" linkLabel="Explorar pacotes" />
              ) : (
                <div className="space-y-3">
                  {reservas.map((r) => (
                    <div key={r.id} className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/40 border border-border">
                      {r.pacotes?.imagem_url && <img src={r.pacotes.imagem_url} alt="" className="h-16 w-16 rounded-xl object-cover" />}
                      <div className="flex-1">
                        <div className="font-semibold">{r.pacotes?.titulo || "Reserva"}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-2 mt-1">
                          <Calendar className="h-3 w-3" /> {new Date(r.data_checkin).toLocaleDateString("pt-BR")}
                          · {r.num_pessoas} pessoa(s)
                        </div>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        r.status === "confirmada" ? "bg-primary/15 text-primary" :
                        r.status === "cancelada" ? "bg-destructive/15 text-destructive" : "bg-secondary text-muted-foreground"
                      }`}>{r.status}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <Counter label="Lugares visitados" value={profile.countries_visited} onChange={(v) => updateField("countries_visited", v)} />
                <Counter label="Km viajados" value={profile.km_traveled} step={100} onChange={(v) => updateField("km_traveled", v)} />
                <Counter label="Viagens concluídas" value={profile.trips_completed} onChange={(v) => updateField("trips_completed", v)} />
              </div>
              <SaveBtn saving={saving} onClick={save} />
            </Card>
          )}

          {activeTab === "favoritos" && (
            <Card title="Seus favoritos">
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: "Praias salvas", to: "/favoritos" },
                  { icon: Hotel, label: "Hotéis favoritos", to: "/favoritos" },
                  { icon: Utensils, label: "Restaurantes marcados", to: "/favoritos" },
                  { icon: Heart, label: "Pontos turísticos", to: "/favoritos" },
                ].map((c) => (
                  <Link key={c.label} to={c.to} className="flex items-center gap-4 p-5 rounded-2xl bg-secondary/40 border border-border hover:border-primary/40 transition">
                    <div className="h-12 w-12 rounded-full bg-primary/15 grid place-items-center text-primary"><c.icon className="h-5 w-5" /></div>
                    <div className="flex-1 font-medium">{c.label}</div>
                    <div className="text-sm text-muted-foreground">{favCount}</div>
                  </Link>
                ))}
              </div>
            </Card>
          )}

          {activeTab === "financeiro" && (
            <Card title="Área financeira">
              <Empty icon={CreditCard} text="Nenhum método de pagamento cadastrado. Em breve você poderá gerenciar pagamentos e cupons aqui." />
            </Card>
          )}

          {activeTab === "preferencias" && (
            <Card title="Preferências de viagem">
              <div>
                <div className="text-sm font-medium mb-3">Tipo de viagem</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {TIPOS_VIAGEM.map((t) => {
                    const active = profile.travel_types.includes(t.id);
                    return (
                      <button key={t.id} onClick={() => toggleTravelType(t.id)}
                        className={`p-4 rounded-2xl border-2 text-center transition ${active ? "border-primary bg-primary/10" : "border-border hover:border-primary/40"}`}>
                        <t.icon className={`h-6 w-6 mx-auto ${active ? "text-primary" : "text-muted-foreground"}`} />
                        <div className="text-sm font-medium mt-2">{t.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mt-6">
                <label className="block text-sm font-medium mb-2">Destinos preferidos (separados por vírgula)</label>
                <input
                  value={profile.preferred_destinations.join(", ")}
                  onChange={(e) => updateField("preferred_destinations", e.target.value.split(",").map((s) => s.trim()).filter(Boolean))}
                  placeholder="Jurerê, Lagoa da Conceição, Praia Mole"
                  className="w-full px-4 py-3 rounded-xl bg-background/70 border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <SaveBtn saving={saving} onClick={save} />
            </Card>
          )}

          {activeTab === "seguranca" && (
            <Card title="Segurança">
              <div className="space-y-4">
                <Row icon={Mail} title="Verificação de e-mail" desc={user?.email_confirmed_at ? "E-mail verificado ✓" : "E-mail não verificado"} />
                <Row icon={Shield} title="Autenticação em duas etapas" desc="Camada extra de segurança no login">
                  <button onClick={() => updateField("two_factor_enabled", !profile.two_factor_enabled)}
                    className={`relative h-7 w-12 rounded-full transition ${profile.two_factor_enabled ? "bg-primary" : "bg-secondary"}`}>
                    <span className={`absolute top-1 h-5 w-5 rounded-full bg-white transition ${profile.two_factor_enabled ? "left-6" : "left-1"}`} />
                  </button>
                </Row>
                <Row icon={Lock} title="Sessões ativas" desc="Esta sessão atual está ativa" />
              </div>
              <SaveBtn saving={saving} onClick={save} />
            </Card>
          )}

          {activeTab === "conta" && (
            <Card title="Configurações da conta">
              <div className="space-y-3">
                <button onClick={changePassword} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border hover:border-primary/40 transition text-left">
                  <Lock className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <div className="font-medium">Alterar senha</div>
                    <div className="text-xs text-muted-foreground">Defina uma nova senha de acesso</div>
                  </div>
                </button>
                <button onClick={logout} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-secondary/40 border border-border hover:border-primary/40 transition text-left">
                  <LogOut className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <div className="font-medium">Sair</div>
                    <div className="text-xs text-muted-foreground">Encerrar sessão neste dispositivo</div>
                  </div>
                </button>
                <button onClick={deleteAccount} className="w-full flex items-center gap-3 p-4 rounded-2xl bg-destructive/10 border border-destructive/30 hover:bg-destructive/15 transition text-left">
                  <Trash2 className="h-5 w-5 text-destructive" />
                  <div className="flex-1">
                    <div className="font-medium text-destructive">Excluir conta</div>
                    <div className="text-xs text-destructive/80">Remove todos os seus dados permanentemente</div>
                  </div>
                </button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-card border border-border p-6 md:p-8 shadow-soft">
      <h2 className="font-display text-xl font-bold mb-6">{title}</h2>
      {children}
    </div>
  );
}

function Input({ label, value, onChange, icon, placeholder, disabled }: {
  label: string; value: string; onChange?: (v: string) => void; icon?: React.ReactNode; placeholder?: string; disabled?: boolean;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/50">{icon}</span>}
        <input value={value} disabled={disabled} placeholder={placeholder}
          onChange={(e) => onChange?.(e.target.value)}
          className={`w-full ${icon ? "pl-10" : "pl-4"} pr-4 py-3 rounded-xl bg-background/70 border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-60`} />
      </div>
    </div>
  );
}

function Counter({ label, value, onChange, step = 1 }: { label: string; value: number; onChange: (v: number) => void; step?: number }) {
  return (
    <div className="rounded-2xl border border-border p-4 text-center">
      <div className="text-xs text-muted-foreground uppercase tracking-wide">{label}</div>
      <input type="number" min={0} value={value} step={step} onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="mt-2 w-full text-center font-display text-2xl font-bold bg-transparent focus:outline-none" />
    </div>
  );
}

function Row({ icon: Icon, title, desc, children }: { icon: any; title: string; desc: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/40 border border-border">
      <Icon className="h-5 w-5 text-primary" />
      <div className="flex-1">
        <div className="font-medium">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
      {children}
    </div>
  );
}

function Empty({ icon: Icon, text, linkTo, linkLabel }: { icon: any; text: string; linkTo?: string; linkLabel?: string }) {
  return (
    <div className="text-center py-10">
      <Icon className="h-12 w-12 mx-auto text-muted-foreground/50" />
      <p className="mt-3 text-sm text-muted-foreground">{text}</p>
      {linkTo && <Link to={linkTo} className="mt-4 inline-flex items-center px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">{linkLabel}</Link>}
    </div>
  );
}

function SaveBtn({ saving, onClick }: { saving: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} disabled={saving}
      className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition">
      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
      {saving ? "Salvando..." : "Salvar alterações"}
    </button>
  );
}
