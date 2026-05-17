import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Heart, Moon, Sun, User } from "lucide-react";
import { useAuth } from "@/lib/useAuth";
import logo from "@/assets/logo.png";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/o-que-fazer", label: "O que Fazer" },
  { to: "/praias", label: "Praias" },
  { to: "/hospedagem", label: "Hospedagem" },
  { to: "/gastronomia", label: "Gastronomia" },
  { to: "/vida-noturna", label: "Vida Noturna" },
  { to: "/eventos", label: "Eventos" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const prefers = window.matchMedia("(prefers-color-scheme: dark)");
    const stored = localStorage.getItem("floripa-theme");
    const isDark = stored ? stored === "dark" : prefers.matches;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("floripa-theme", next ? "dark" : "light");
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass-strong shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <img src={logo} alt="VisitFloripa" className="h-10 w-10 object-contain transition-transform group-hover:rotate-6" />
          <span className="font-display text-xl font-bold tracking-tight">
            Visit<span className="text-gradient">Floripa</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground rounded-md transition-colors relative after:absolute after:left-3 after:right-3 after:bottom-1 after:h-px after:bg-primary after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              activeProps={{ className: "text-foreground after:scale-x-100" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Alternar tema"
            className="h-9 w-9 grid place-items-center rounded-full hover:bg-secondary transition-colors"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/favoritos"
            aria-label="Favoritos"
            className="hidden sm:grid h-9 w-9 place-items-center rounded-full hover:bg-secondary transition-colors"
          >
            <Heart className="h-4 w-4" />
          </Link>
          <Link
            to={user ? "/perfil" : "/login"}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 shadow-soft transition"
          >
            {user ? <><User className="h-4 w-4" /> Perfil</> : "Entrar"}
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden h-9 w-9 grid place-items-center rounded-full hover:bg-secondary"
            aria-label="Menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden glass-strong border-t border-border animate-[fade-in_.25s_ease-out]">
          <div className="px-4 py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-3 py-2.5 rounded-md text-sm font-medium hover:bg-secondary"
                activeProps={{ className: "bg-secondary text-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="mt-2 px-3 py-2.5 rounded-md bg-primary text-primary-foreground text-center text-sm font-medium"
            >
              Entrar / Cadastrar
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
