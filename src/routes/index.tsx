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
      { title: "365 Días de Velas Rentables | Consulta el precio en tu moneda" },
      {
        name: "description",
        content:
          "Descubre la guía 365 Días de Velas Rentables y consulta el precio disponible para tu país.",
      },
      { property: "og:title", content: "365 Días de Velas Rentables" },
      {
        property: "og:description",
        content: "Selecciona tu país para consultar el precio en tu moneda y conocer la guía completa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Presell,
});

const GARANTIAS = [
  { Icono: Zap, texto: "Acceso inmediato" },
  { Icono: ShieldCheck, texto: "Garantía de 7 días" },
  { Icono: Clock, texto: "Pago único" },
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
      aria-label={`Ver precios para ${pais.nombre} en ${pais.moneda}`}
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
          Consultar precio en {pais.moneda}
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
        extra: { pais_id: id, moneda: pais.moneda },
      });
    }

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
        🌎 PRECIO EN TU MONEDA • ACCESO DIGITAL
      </div>

      <main className="mx-auto flex max-w-2xl flex-col items-center px-5 py-10 text-center sm:py-16">
        <span className="rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
          365 días de ideas, recetas y creatividad
        </span>

        <h1 className="mt-5 text-3xl leading-tight sm:text-5xl">
          Descubre <span className="text-gold">365 Días de Velas Rentables</span>
        </h1>
        <p className="mt-3 max-w-md text-sm text-muted-foreground sm:text-base">
          Elige tu país para ver el precio del guía <strong>365 Días de Velas Rentables</strong> en
          tu propia moneda.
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
          {elegido ? "Preparando tu oferta…" : ""}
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
      </main>
    </div>
  );
}
