import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { LISTA_PAISES, type PaisId } from "@/lib/paises";
import packAsset from "@/assets/pack-365-espanol.png.asset.json";

const HERO = packAsset.url;


export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: HERO }],
    meta: [
      { title: "¿Desde dónde nos ves? | 365 Días de Velas Rentables" },
      {
        name: "description",
        content:
          "Elige tu país y mira el precio en tu moneda del guía 365 Días de Velas Rentables.",
      },
      { property: "og:title", content: "¿Desde dónde nos ves? | Velas Rentables" },
      {
        property: "og:description",
        content: "Elige tu país y mira el precio en tu moneda con acceso inmediato.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },

    ],
  }),
  component: Presell,
});

function Presell() {
  const navigate = useNavigate();

  const elegir = (id: PaisId) => {
    try {
      localStorage.setItem("pais", id);
    } catch {
      /* ignora */
    }
    navigate({ to: "/oferta", search: { pais: id } });
  };

  return (
    <div className="min-h-screen">
      <div className="bg-accent py-2.5 text-center text-xs font-extrabold tracking-wide text-accent-foreground sm:text-sm">
        ⚡ SOLO HOY: ASEGURA TU ACCESO
      </div>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-5 py-10 text-center sm:py-16">
        <span className="rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
          Guía completa anual
        </span>

        <h1 className="mt-5 text-3xl leading-tight sm:text-5xl">
          ¿Desde dónde nos <span className="text-gold">ves</span>?
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Elige tu país para ver el precio del guía <strong>365 Días de Velas Rentables</strong> en
          tu propia moneda.
        </p>

        <div className="mt-8 grid w-full gap-3">
          {LISTA_PAISES.map((pais) => (
            <button
              key={pais.id}
              type="button"
              onClick={() => elegir(pais.id)}
              className="card-soft flex items-center justify-between gap-3 px-5 py-4 text-left transition-transform hover:-translate-y-0.5 hover:border-primary"
            >
              <span className="flex items-center gap-3">
                <span className="text-2xl">{pais.bandera}</span>
                <span className="font-display text-lg font-extrabold">{pais.nombre}</span>
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {pais.moneda} →
              </span>
            </button>
          ))}
        </div>

        <img
          src={HERO}
          alt="365 Días de Velas Rentables — guía completa anual"
          width={1024}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="mt-10 aspect-square w-full max-w-md rounded-2xl"
        />

        <p className="mt-6 text-xs text-muted-foreground">
          Pago único • Acceso inmediato • Garantía de 7 días
        </p>
      </main>
    </div>
  );
}
