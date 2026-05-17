import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-40 h-12 w-12 grid place-items-center rounded-full bg-primary text-primary-foreground shadow-glow hover:scale-110 transition-transform animate-[fade-in_.3s_ease-out]"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
