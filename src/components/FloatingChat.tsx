import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ from: "bot" | "me"; t: string }[]>([
    { from: "bot", t: "Olá! 🌊 Sou a assistente da VisitFloripa. Como posso ajudar sua viagem?" },
  ]);
  const [v, setV] = useState("");

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!v.trim()) return;
    const text = v.trim();
    setMsgs((m) => [...m, { from: "me", t: text }]);
    setV("");
    setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", t: "Ótima pergunta! Em breve um especialista vai te responder. Enquanto isso, dá uma olhada nos nossos pacotes 🏝️" }]);
    }, 700);
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Abrir chat"
        className="fixed bottom-6 left-6 z-40 h-14 w-14 grid place-items-center rounded-full bg-hero-gradient text-primary-foreground shadow-glow hover:scale-110 transition-transform"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
      {open && (
        <div className="fixed bottom-24 left-6 z-40 w-[min(360px,calc(100vw-3rem))] glass-strong rounded-3xl shadow-glow overflow-hidden flex flex-col animate-[fade-up_.3s_ease-out]">
          <div className="px-5 py-4 bg-hero-gradient text-primary-foreground">
            <div className="font-display text-lg font-semibold">Atendimento</div>
            <div className="text-xs opacity-90">Online agora · resposta em minutos</div>
          </div>
          <div className="flex-1 max-h-80 overflow-y-auto p-4 space-y-2">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                <div className={`px-3 py-2 rounded-2xl text-sm max-w-[80%] ${
                  m.from === "me" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-secondary rounded-bl-sm"
                }`}>{m.t}</div>
              </div>
            ))}
          </div>
          <form onSubmit={send} className="p-3 border-t border-border flex gap-2">
            <input
              value={v}
              onChange={(e) => setV(e.target.value)}
              placeholder="Escreva uma mensagem…"
              className="flex-1 px-3 py-2 rounded-full bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button className="h-9 w-9 grid place-items-center rounded-full bg-primary text-primary-foreground hover:opacity-90"><Send className="h-4 w-4" /></button>
          </form>
        </div>
      )}
    </>
  );
}
