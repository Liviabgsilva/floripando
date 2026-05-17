import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { useState } from "react";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <img src={logo} alt="VisitFloripa" className="h-10 w-10 object-contain" />
            <span className="font-display text-xl font-bold">
              Visit<span className="text-gradient">Floripa</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Sua porta de entrada para a Ilha da Magia. Praias, sabores e experiências inesquecíveis em Florianópolis.
          </p>
          <div className="flex gap-3 mt-5">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="h-9 w-9 grid place-items-center rounded-full bg-background hover:bg-primary hover:text-primary-foreground transition shadow-soft"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Explorar</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/praias" className="hover:text-foreground">Praias</Link></li>
            <li><Link to="/hospedagem" className="hover:text-foreground">Hospedagem</Link></li>
            <li><Link to="/gastronomia" className="hover:text-foreground">Gastronomia</Link></li>
            <li><Link to="/vida-noturna" className="hover:text-foreground">Vida Noturna</Link></li>
            <li><Link to="/eventos" className="hover:text-foreground">Eventos</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Contato</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> Centro, Florianópolis – SC</li>
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 text-primary" /> +55 (48) 99999-0000</li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" /> ola@visitfloripa.com</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Newsletter</h4>
          <p className="text-sm text-muted-foreground mb-3">Receba dicas e promoções da ilha.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (email) { setSent(true); setEmail(""); } }}
            className="flex flex-col gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Seu e-mail"
              className="px-3 py-2 rounded-md bg-background border border-input text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button className="px-3 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
              Inscrever
            </button>
            {sent && <span className="text-xs text-primary">Obrigado por se inscrever!</span>}
          </form>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} VisitFloripa · Feito com ♥ na Ilha da Magia
      </div>
    </footer>
  );
}
