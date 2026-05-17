import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BackToTop } from "@/components/BackToTop";
import { FloatingChat } from "@/components/FloatingChat";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4">
      <div className="absolute inset-0 bg-hero-gradient opacity-10" />
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-aqua/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-ocean/30 blur-3xl" />
      <div className="relative max-w-lg text-center">
        <div className="font-display text-[10rem] leading-none font-bold text-gradient">404</div>
        <h2 className="mt-2 font-display text-3xl font-bold">Você se perdeu na ilha</h2>
        <p className="mt-3 text-muted-foreground">
          Esta página foi levada pela maré. Que tal voltar e descobrir as praias mais lindas de Florianópolis?
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link to="/" className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold shadow-soft hover:scale-105 transition">
            Voltar ao início
          </Link>
          <Link to="/praias" className="px-6 py-3 rounded-full glass-strong text-sm font-semibold hover:scale-105 transition">
            Ver praias
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "VisitFloripa — Turismo em Florianópolis" },
      { name: "description", content: "Descubra Florianópolis: praias paradisíacas, hospedagem, gastronomia, vida noturna e eventos na Ilha da Magia." },
      { name: "author", content: "VisitFloripa" },
      { property: "og:title", content: "VisitFloripa — Turismo em Florianópolis" },
      { property: "og:description", content: "Descubra Florianópolis: praias paradisíacas, hospedagem, gastronomia, vida noturna e eventos na Ilha da Magia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "VisitFloripa — Turismo em Florianópolis" },
      { name: "twitter:description", content: "Descubra Florianópolis: praias paradisíacas, hospedagem, gastronomia, vida noturna e eventos na Ilha da Magia." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/19ed68d5-d557-4891-9707-a865fde0470b/id-preview-9705fad0--a6589fd7-f2a7-4e04-b879-d0f60ac9edf1.lovable.app-1778273745498.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/19ed68d5-d557-4891-9707-a865fde0470b/id-preview-9705fad0--a6589fd7-f2a7-4e04-b879-d0f60ac9edf1.lovable.app-1778273745498.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SiteHeader />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <SiteFooter />
      <BackToTop />
      <FloatingChat />
      <Toaster />
    </QueryClientProvider>
  );
}
