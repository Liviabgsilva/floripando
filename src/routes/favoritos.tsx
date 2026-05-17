import { createFileRoute, Link } from "@tanstack/react-router";
import { useFavorites } from "@/lib/favorites";
import { Heart } from "lucide-react";
import { PageHero } from "./praias";
import lagoa from "@/assets/praia-lagoa.jpg";

export const Route = createFileRoute("/favoritos")({
  head: () => ({ meta: [{ title: "Favoritos — VisitFloripa" }] }),
  component: FavPage,
});

function FavPage() {
  const { ids } = useFavorites();
  return (
    <>
      <PageHero title="Meus Favoritos" subtitle="Os destinos que conquistaram seu coração" img={lagoa} />
      <section className="py-14 mx-auto max-w-7xl px-4">
        {ids.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="h-12 w-12 mx-auto text-primary/40" />
            <p className="mt-4 text-muted-foreground">Você ainda não favoritou nenhum destino.</p>
            <Link to="/praias" className="mt-6 inline-flex px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
              Explorar praias
            </Link>
          </div>
        ) : (
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ids.map((id) => (
              <li key={id} className="rounded-2xl bg-card border border-border p-5 shadow-soft">
                <div className="font-display text-lg capitalize">{id.replace("-", " ")}</div>
                <div className="text-xs text-muted-foreground mt-1">Salvo nos favoritos</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
