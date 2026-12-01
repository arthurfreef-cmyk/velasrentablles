import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronRight, Loader2, ShieldCheck, Zap, Clock } from "lucide-react";
import { LISTA_PAISES, type Pais, type PaisId } from "@/lib/paises";
import { cn } from "@/lib/utils";
import { useTrackMetaEvent } from "@/hooks/use-meta-events";
import packAsset from "@/assets/pack-365-espanol.png.asset.json";

const HERO = packAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "preload", as: "image", href: HERO }],
    meta: [
      { title: "365 Días de Velas Rentables | Selecciona tu país" },
      {
        name: "description",
        content:
          "Descubre la guía 365 Días de Velas Rentables y selecciona tu país para continuar.",
      },
      { property: "og:title", content: "365 Días de Velas Rentables" },
      {
        property: "og:description",
        content: "Selecciona tu país de origen para continuar.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Presell,
});

const GARANTIAS = [
  { Icono: Zap, texto: "Selección rápida" },
  { Icono: ShieldCheck, texto: "Pago en checkout Hotmart" },
  { Icono: Clock, texto: "Producto 100% digital" },
] as const;

function BotonPais({
  pais,
  estado,
  onSeleccionar,
}: {
  pais: Pais;
  estado: "libre" | "activo" | "atenuado";
  onSeleccionar: (id: PaisId) => void;
}) {
  return (
    <button
      type="button"
      disabled={estado !== "libre"}
      onClick={() => onSeleccionar(pais.id)}
      aria-label={`Seleccionar ${pais.nombre} como país de origen`}
      className={cn(
        "card-soft group relative flex w-full items-center gap-3 overflow-hidden px-4 py-4 text-left",
        "transition-all duration-200 ease-out outline-none sm:px-5",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        estado === "libre" &&
          "cursor-pointer hover:-translate-y-0.5 hover:border-primary active:translate-y-0 active:scale-[0.985]",
        estado === "activo" && "scale-[0.99] border-primary",
        estado === "atenuado" && "opacity-45",
      )}
    >
      <span
        aria-hidden
        className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-2xl transition-transform duration-200 group-hover:scale-110"
      >
        {pais.bandera}
      </span>

      <span className="flex min-w-0 flex-col">
        <span className="font-display truncate text-lg font-extrabold">{pais.nombre}</span>
        <span className="text-xs font-semibold text-muted-foreground">
          Continuar desde {pais.nombre}
        </span>
      </span>

      <span className="ml-auto flex shrink-0 items-center">
        {estado === "activo" ? (
          <Loader2 className="h-5 w-5 animate-spin text-primary" />
        ) : (
          <ChevronRight className="h-5 w-5 text-primary transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </span>
    </button>
  );
}

function Presell() {
  const navigate = useNavigate();
  const trackEvent = useTrackMetaEvent();
  const [elegido, setElegido] = useState<PaisId | null>(null);

  const elegir = (id: PaisId) => {
    if (elegido) return;
    setElegido(id);

    const pais = LISTA_PAISES.find((p) => p.id === id);
    if (pais) {
      void trackEvent({
        eventName: "Lead",
        contentName: `Selección país - ${pais.nombre}`,
        contentType: "country_selector",
        extra: { pais_id: id },
      });
    }

    try {
      localStorage.setItem("pais", id);
      // Autoriza la oferta únicamente después de una selección real en la presell.
      sessionStorage.setItem("presell_pais_seleccionado", id);
    } catch {
      /* La selección también viaja en la URL. */
    }
    navigate({ to: "/oferta", search: { pais: id } });
  };

  return (
    <div className="min-h-screen">
      <div className="bg-accent py-2.5 text-center text-xs font-extrabold tracking-wide text-accent-foreground sm:text-sm">
        🌎 CONTENIDO DIGITAL • ACCESO DESDE TU PAÍS
      </div>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-5 py-10 text-center sm:py-16">
        <span className="rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
          365 días de ideas, recetas y creatividad
        </span>

        <h1 className="mt-5 text-3xl leading-tight sm:text-5xl">
          Descubre <span className="text-gold">365 Días de Velas Rentables</span>
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Selecciona tu país de origen para continuar con la experiencia de{" "}
          <strong>365 Días de Velas Rentables</strong>.
        </p>

        <div className="mt-8 grid w-full gap-3">
          {LISTA_PAISES.map((pais) => (
            <BotonPais
              key={pais.id}
              pais={pais}
              estado={!elegido ? "libre" : elegido === pais.id ? "activo" : "atenuado"}
              onSeleccionar={elegir}
            />
          ))}
        </div>

        <p
          aria-live="polite"
          className="mt-4 h-4 text-xs font-bold text-primary"
        >
          {elegido ? "Continuando…" : ""}
        </p>

        <img
          src={HERO}
          alt="Guía 365 Días de Velas Rentables para crear y vender velas artesanales"
          width={1024}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="mt-6 aspect-square w-full max-w-md rounded-2xl"
        />

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
          {GARANTIAS.map(({ Icono, texto }) => (
            <li key={texto} className="flex items-center gap-1.5">
              <Icono className="h-4 w-4 shrink-0 text-primary" aria-hidden />
              {texto}
            </li>
          ))}
        </ul>

        <div className="mt-8 w-full rounded-2xl border border-border bg-secondary/50 p-4 text-left sm:p-5">
          <p className="text-sm font-bold">Información clara antes de comprar</p>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Elegir tu país solo sirve para mostrarte la oferta correspondiente. No se realiza ningún cobro en este paso.
            Si decides continuar, podrás revisar el precio, los medios de pago y las condiciones en el checkout de Hotmart.
          </p>
        </div>
      </main>

      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">
        <p className="font-semibold text-foreground">365 Días de Velas Rentables</p>
        <p className="mt-2">Producto digital · Soporte: <a className="underline" href="mailto:soporte@365velas.com">soporte@365velas.com</a></p>
        <p className="mt-2">
          <a className="underline" href="/terminos">Términos de uso</a>
          {" · "}
          <a className="underline" href="/privacidad">Política de privacidad</a>
        </p>
      </footer>
    </div>
  );
}
