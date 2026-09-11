import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode, type MouseEvent } from "react";
import { CHECKOUT_URL, PAISES, esPaisId, type Pais, type PaisId } from "@/lib/paises";
import { useTrackMetaEvent } from "@/hooks/use-meta-events";
import packAsset from "@/assets/pack-365-espanol.png.asset.json";
import basicoAsset from "@/assets/mockup-plan-basico.png.asset.json";

const HERO = packAsset.url;
const PACK = packAsset.url;
const PACK_BASICO = basicoAsset.url;

const GALERIA = [
  "5ffe81a1-dd51-4665-aee8-184b6d3a840f/porDfq2056136.jpg",
  "7f5e3a45-ae74-43e3-8b1f-5f23fa2f782b/mAyjrz2056136.jpg",
  "fefbdad4-826c-406e-b31c-d154dc02a6b5/JXMaYi2056136.jpg",
  "262b1850-1146-48de-ab03-c20fa1f7f843/nRjofv2056136.jpg",
  "883778dd-d8c1-4381-8046-4663b213b184/KiInqG2056136.jpg",
  "dca9f738-5d8c-4825-979b-24d6b177b6a0/FDpkbM2056136.jpg",
  "59e673e2-36a2-468f-aaa4-553c375f8f91/FKrriD2056136.jpg",
  "e619e218-fbf9-4768-a5af-c8e25ddc3d40/LcwGvS2056136.jpg",
  "9d13ebee-93c8-4bf9-8ecc-56f8f8f93e25/XjPcPg2056136.jpg",
  "167da6cb-825e-4427-bb97-4b8e7ebe593a/caYbzH2056136.jpg",
  "0ce7a1a7-7926-4f69-ba48-39cc64e371d9/XYIFrI2056136.jpg",
  "ce7c7e39-e3c1-4628-a468-603ed68fb747/YJxuiS2056136.jpg",
].map((p) => `https://velasartesanaiis.lovable.app/__l5e/assets-v1/${p}`);

const APRENDIZAJES = [
  {
    titulo: "Inspiración diaria",
    texto:
      "365 ideas de velas, una para cada día del año, para mantener tu producción siempre innovadora y sin bloqueos creativos.",
  },
  {
    titulo: "Recetas probadas y aprobadas",
    texto:
      "Fórmulas detalladas para velas de todos los tipos, desde las más simples hasta las más elaboradas, listas para reproducir.",
  },
  {
    titulo: "Estrategias de venta por temporada",
    texto:
      "Aprende a crear velas temáticas para fechas especiales y eventos, maximizando tus ventas todo el año.",
  },
  {
    titulo: "Optimización de producción",
    texto:
      "Consejos prácticos para producir en escala sin perder la calidad artesanal que enamora a tus clientas.",
  },
  {
    titulo: "Marketing y difusión",
    texto:
      "Estrategias para atraer y fidelizar clientas durante todo el año, con un flujo constante de ventas.",
  },
  {
    titulo: "Ganancia constante todo el año",
    texto:
      "Un método diario para transformar tu pasión en un negocio próspero y previsible, con facturación siempre en alza.",
  },
];

const BONOS = [
  {
    titulo: "Calendario de contenido para redes sociales",
    texto:
      "Ideas de publicaciones para cada mes del año — tu marca siempre presente y relevante en las redes.",
  },
  {
    titulo: "Guía de tendencias anuales",
    texto:
      "Anticipa las novedades del mercado y mantente siempre por delante de la competencia con estilos que venden.",
  },
  {
    titulo: "Planilla de control financiero anual",
    texto:
      "Organiza tus finanzas, acompaña tu ganancia y planifica el crecimiento de tu negocio mes a mes.",
  },
  {
    titulo: "Acceso a la comunidad exclusiva",
    texto:
      "Intercambia experiencias y consejos con otras artesanas durante todo el año en un espacio solo para miembros.",
  },
  {
    titulo: "Catálogo secreto de velas de lujo y premium",
    texto:
      "Modelos sofisticados inspirados en las velas artesanales más elegantes de Pinterest e Instagram.",
  },
  {
    titulo: "Guía “Cómo hacer que tus velas parezcan caras”",
    texto:
      "Pequeños detalles visuales que aumentan el valor percibido de tus velas y el precio final.",
  },
];

const TESTIMONIOS = [
  {
    cita:
      "Ya vendí mi primer lote completo usando solo las recetas del primer mes. El paso a paso es tan claro que no tuve ninguna duda.",
    nombre: "Mariana G.",
    detalle: "Ciudad de México",
  },
  {
    cita:
      "Lo que más me ayudó fue la planilla financiera y el calendario de contenido. Dejé de improvisar y hoy tengo pedidos todas las semanas.",
    nombre: "Carolina R.",
    detalle: "Bogotá, Colombia",
  },
  {
    cita:
      "Empecé desde cero, sin saber nada de velas. En tres meses ya tenía mi catálogo y clientas fijas. La comunidad vale oro.",
    nombre: "Lucía F.",
    detalle: "Madrid, España",
  },
] as const;

const ITEMS_COMPLETO = [
  "365 Días de Velas Rentables: guía completa anual",
  "Calendario de contenido para redes sociales",
  "Guía de tendencias anuales",
  "Planilla de control financiero anual",
  "Acceso a la comunidad exclusiva",
  "Catálogo secreto de velas de lujo y premium",
  "Guía “Cómo hacer que tus velas parezcan caras”",
  "Lista de proveedores favoritos para principiantes",
];

const FAQ = [
  {
    p: "¿El acceso es inmediato?",
    r: "Sí. Apenas se confirma el pago recibes el acceso al material en tu correo, al instante.",
  },
  {
    p: "¿El material es digital?",
    r: "Sí, es 100% digital. Lo puedes ver desde el celular, la tablet o la computadora.",
  },
  {
    p: "¿Sirve para principiantes?",
    r: "Totalmente. Cada modelo trae la receta paso a paso, incluso si nunca hiciste una vela.",
  },
  {
    p: "¿Además de los modelos también recibo las recetas?",
    r: "Sí. Cada uno de los 365 modelos viene con su receta completa de materiales y medidas.",
  },
  {
    p: "¿Voy a poder hacerlas sin experiencia?",
    r: "Sí. El lenguaje es simple y directo, pensado para que cualquier persona empiece desde cero.",
  },
  {
    p: "¿Puedo acceder desde el celular?",
    r: "Claro. El contenido se adapta a cualquier pantalla y lo puedes consultar donde estés.",
  },
  {
    p: "¿El pago es único?",
    r: "Sí, pagas una sola vez y el acceso queda tuyo, sin mensualidades.",
  },
  {
    p: "¿Por cuánto tiempo tengo acceso?",
    r: "El acceso es de por vida, con las actualizaciones incluidas.",
  },
];

type Busqueda = { pais?: PaisId };

export const Route = createFileRoute("/oferta")({
  validateSearch: (search: Record<string, unknown>): Busqueda => {
    const pais = typeof search["pais"] === "string" ? search["pais"] : undefined;
    return esPaisId(pais) ? { pais } : {};
  },

  head: () => ({
    links: [{ rel: "preload", as: "image", href: HERO }],
    meta: [
      { title: "365 Días de Velas Rentables — Guía Completa Anual" },
      {
        name: "description",
        content:
          "Un año entero de modelos, recetas y estrategias para crear y vender velas artesanales con ganancia constante.",
      },
      { property: "og:title", content: "365 Días de Velas Rentables — Guía Completa Anual" },
      {
        property: "og:description",
        content: "365 modelos con recetas listas, bonos exclusivos y garantía de 7 días.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Oferta,
});

function Contador() {
  const [restante, setRestante] = useState(15 * 60);

  useEffect(() => {
    const id = setInterval(() => setRestante((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);

  const horas = Math.floor(restante / 3600);
  const minutos = Math.floor((restante % 3600) / 60);
  const segundos = restante % 60;
  const bloques = [
    { valor: horas, rotulo: "Horas" },
    { valor: minutos, rotulo: "Minutos" },
    { valor: segundos, rotulo: "Segundos" },
  ];

  return (
    <div className="mt-4 flex justify-center gap-2.5">
      {bloques.map((b) => (
        <div key={b.rotulo} className="card-soft w-20 px-2 py-2 text-center">
          <p className="font-display text-2xl font-extrabold text-gold">
            {String(b.valor).padStart(2, "0")}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
            {b.rotulo}
          </p>
        </div>
      ))}
    </div>
  );
}

function BotonPlanes({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const irAPlanes = () => {
    const el = document.getElementById("planes");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <button
      type="button"
      onClick={irAPlanes}
      className={`${className ?? ""} items-center justify-center rounded-full bg-accent px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-accent-foreground transition-transform hover:-translate-y-0.5`}
    >
      {children}
    </button>
  );
}

interface BotonCheckoutProps {
  href: string;
  plano: "completo" | "basico";
  pais: Pais;
  children: ReactNode;
  className?: string;
}

function BotonCheckout({ href, plano, pais, children, className }: BotonCheckoutProps) {
  const trackEvent = useTrackMetaEvent();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const precio = plano === "completo" ? pais.precio : pais.precioEsencial;
    const valorNumerico = parsePriceValue(precio);

    void trackEvent({
      eventName: "InitiateCheckout",
      value: valorNumerico,
      currency: pais.moneda,
      contentName: `Plan ${plano} - ${pais.nombre}`,
      contentIds: [`plan-${plano}`],
      contentType: "product",
      numItems: 1,
      extra: { pais_id: pais.id, plano },
    });

    // Let the default navigation happen after a brief moment so the pixel fires.
    if (href.startsWith("http")) {
      event.preventDefault();
      window.location.href = href;
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      className={className}
    >
      {children}
    </a>
  );
}

function parsePriceValue(price: string): number | undefined {
  const match = price.replace(/\./g, "").replace(/,/g, ".").match(/[\d.]+/);
  if (!match) return undefined;
  const parsed = parseFloat(match[0]);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function Oferta() {
  const { pais: paisBusqueda } = Route.useSearch();
  const [pais, setPais] = useState<Pais | null>(paisBusqueda ? PAISES[paisBusqueda] : null);
  const trackEvent = useTrackMetaEvent();

  useEffect(() => {
    if (pais) return;
    try {
      const guardado = localStorage.getItem("pais");
      if (esPaisId(guardado)) setPais(PAISES[guardado]);
    } catch {
      /* ignora */
    }
  }, [pais]);

  useEffect(() => {
    if (!pais) return;

    void trackEvent({
      eventName: "ViewContent",
      value: parsePriceValue(pais.precio),
      currency: pais.moneda,
      contentName: "365 Días de Velas Rentables",
      contentIds: ["365-velas-rentables"],
      contentType: "product",
      extra: { pais_id: pais.id },
    });
  }, [pais, trackEvent]);

  return (
    <div className="min-h-screen">
      <div className="bg-accent py-2.5 text-center text-xs font-extrabold tracking-wide text-accent-foreground sm:text-sm">
        ⚡ Solo hoy: asegura tu acceso
      </div>

      {/* Hero */}
      <header className="mx-auto max-w-3xl px-4 py-8 text-center sm:px-5 sm:py-16">
        <span className="inline-block rounded-full border border-border bg-secondary px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground sm:px-4 sm:text-[11px]">
          Guía completa anual
        </span>
        <h1 className="mt-4 text-[2rem] leading-[1.08] sm:mt-5 sm:text-6xl">
          365 Días de <span className="text-gold">Velas Rentables</span>
        </h1>
        <p className="mt-3 text-base font-bold sm:text-2xl">
          Un año entero de creaciones y ventas de éxito
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:mt-4 sm:text-base">
          Transforma tu pasión en un negocio próspero con un método diario que te enseña a crear,
          innovar y vender velas artesanales durante todo el año, garantizando ganancia constante y
          clientas fieles.
        </p>

        <img
          src={HERO}
          alt="365 Días de Velas Rentables — plan completo con guía, bonos y plantillas"
          width={1024}
          height={1024}
          fetchPriority="high"
          decoding="async"
          className="mx-auto mt-6 aspect-square w-full max-w-lg rounded-2xl sm:mt-8"
        />

        <p className="mx-auto mt-6 max-w-xl text-sm font-bold sm:text-base">
          Ganancia comprobada por alumnas de hasta{" "}
          <span className="text-gold">USD 600</span> al mes
        </p>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          ¿Cansada de buscar inspiración y recetas nuevas todos los días? Con 365 Días de Velas
          Rentables tendrás un año entero de creatividad y facturación garantizada — un calendario
          completo de modelos, recetas y estrategias de venta.
        </p>

        <PrecioBloque pais={pais} />

        <p className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold text-muted-foreground">
          <span>Compra 100% segura</span>
          <span>Garantía de 7 días</span>
          <span>+2.400 alumnas</span>
          <span>Calificación 4.9/5</span>
          <span>Pago seguro</span>
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          2.418 personas ya adquirieron la guía
        </p>
      </header>

      {/* Galería */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="text-center text-xl sm:text-4xl">
          Un año entero de modelos y recetas a tu alcance
        </h2>
        <p className="mt-3 text-center text-sm font-bold">
          Aquí simplemente: eliges → copias → produces.
        </p>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:grid-cols-4 sm:gap-3">
          {GALERIA.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`Modelo de vela ${i + 1}`}
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover"
            />
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="text-center text-xl sm:text-4xl">
          Lo que dicen quienes ya están dentro
        </h2>
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Más de 2.400 alumnas con calificación promedio de 4.9/5
        </p>
        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4">
          {TESTIMONIOS.map((t) => (
            <figure key={t.nombre} className="card-soft flex flex-col p-5">
              <p className="text-gold text-sm tracking-widest" aria-label="Calificación 5 de 5">
                ★★★★★
              </p>
              <blockquote className="mt-3 flex-1 text-sm text-muted-foreground">
                “{t.cita}”
              </blockquote>
              <figcaption className="mt-4 text-xs">
                <span className="font-bold">{t.nombre}</span>
                <span className="text-muted-foreground"> · {t.detalle}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Aprendizajes */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="text-center text-xl sm:text-4xl">Qué vas a aprender en 365 días</h2>
        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {APRENDIZAJES.map((item) => (
            <div key={item.titulo} className="card-soft p-4 sm:p-5">
              <h3 className="text-base sm:text-lg">{item.titulo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Llamado con contador */}
      <section className="mx-auto max-w-2xl px-4 py-8 text-center sm:px-5 sm:py-10">
        <h2 className="text-xl sm:text-3xl">
          Empieza hoy un año entero de creaciones y ventas de éxito
        </h2>
        <p className="mt-3 text-xs text-muted-foreground">
          Pago único • Acceso inmediato • Programa anual digital
        </p>
        <p className="mt-5 text-sm font-bold">Aprovecha la oferta por tiempo limitado</p>
        <Contador />
        <BotonPlanes className="mt-6 inline-flex w-full max-w-sm">
          ¡Quiero mi guía 365 días ahora!
        </BotonPlanes>
      </section>

      {/* Bonos */}
      <section className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="text-center text-xl sm:text-4xl">
          Bonos exclusivos para impulsar tu negocio
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
          Un programa anual completo con modelos, recetas y estrategias, además de bonos hechos para
          acelerar tu resultado.
        </p>
        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {BONOS.map((bono) => (
            <div key={bono.titulo} className="card-soft p-4 sm:p-5">
              <h3 className="text-base sm:text-lg">{bono.titulo}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{bono.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Paquetes */}
      <section id="planes" className="mx-auto max-w-5xl px-4 py-8 sm:px-5 sm:py-10">
        <p className="text-center text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
          Elige cómo deseas acceder
        </p>
        <h2 className="mt-3 text-center text-xl sm:text-4xl">
          Empieza tu año de velas rentables
        </h2>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          37 personas adquirieron en los últimos 7 días
        </p>

        {!pais ? (
          <ElegirPais />
        ) : (
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            {/* Esencial */}
            <div className="card-soft flex flex-col border-primary p-5 sm:p-6">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
                Plan Básico
              </span>
              <img
                src={PACK_BASICO}
                alt="Plan Básico: guía 365 Días de Velas Rentables con guías de ceras y aromas"
                loading="lazy"
                className="mt-4 w-full rounded-xl"
              />
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Recibes solo el material principal:
              </p>
              <ul className="mt-2 space-y-2 text-sm">
                <li className="font-bold">365 Días de Velas Rentables: guía completa anual</li>
                <li className="text-muted-foreground">
                  Sin bonos ni materiales extra — solo los 365 modelos con recetas
                </li>
              </ul>
              <div className="mt-auto pt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  De <span className="line-through">{pais.precioEsencialAntes}</span> por:
                </p>
                <p className="font-display text-4xl font-extrabold text-gold">
                  {pais.precioEsencial}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">o {pais.cuotasEsencial}</p>
                <p className="mt-1 text-xs font-bold">Garantía de 7 días</p>
                <BotonCheckout
                  href={CHECKOUT_URL}
                  plano="basico"
                  pais={pais}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-border bg-secondary px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide"
                >
                  Quiero el plan básico
                </BotonCheckout>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Checkout seguro • Tarjeta en hasta 3 pagos
                </p>
              </div>
            </div>

            {/* Completo */}
            <div className="card-soft flex flex-col border-primary p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-accent-foreground">
                  Más vendido
                </span>
                <span className="text-[11px] font-bold text-muted-foreground">
                  92% de las personas eligen esta opción
                </span>
              </div>
              <span className="mt-3 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
                Plan Completo
              </span>
              <img
                src={PACK}
                alt="Plan Completo: guía 365 Días de Velas Rentables con todos los bonos"
                loading="lazy"
                className="mt-4 w-full rounded-xl"
              />
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Recibes la guía + todos los bonos:
              </p>
              <ul className="mt-2 space-y-2 text-sm">
                {ITEMS_COMPLETO.map((item, i) => (
                  <li key={item} className={i === 0 ? "font-bold" : "text-muted-foreground"}>
                    {i === 0 ? item : `+ Bono: ${item}`}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6 text-center">
                <p className="text-sm text-muted-foreground">
                  De <span className="line-through">{pais.precioAntes}</span> por:
                </p>
                <p className="font-display text-4xl font-extrabold text-gold sm:text-5xl">
                  {pais.precio}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">o {pais.cuotas}</p>
                <p className="mt-1 text-xs font-bold">Garantía de 7 días</p>
                <BotonCheckout
                  href={CHECKOUT_URL}
                  plano="completo"
                  pais={pais}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-accent px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-accent-foreground transition-transform hover:-translate-y-0.5"
                >
                  Quiero el plan completo
                </BotonCheckout>
                <p className="mt-3 text-[11px] text-muted-foreground">
                  Checkout seguro • Tarjeta en hasta 3 pagos
                </p>
              </div>
            </div>
          </div>
        )}

        <p className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1 text-center text-xs text-muted-foreground">
          <span>Entorno cifrado (SSL)</span>
          <span>Pago procesado de forma segura</span>
          <span>Tus datos de pago no quedan con nosotras</span>
        </p>
        {pais ? (
          <p className="mt-3 text-center">
            <Link to="/" className="text-[11px] underline text-muted-foreground">
              Cambiar de país
            </Link>
          </p>
        ) : null}
      </section>

      {/* Garantía */}
      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-5 sm:py-10">
        <div className="card-soft p-6 text-center sm:p-8">
          <span className="inline-block rounded-full border border-border bg-secondary px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-widest text-muted-foreground">
            Garantía incondicional de 7 días
          </span>
          <h2 className="mt-4 text-xl sm:text-3xl">Compra sin riesgo</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Accede al contenido, explora los modelos y prueba las recetas con tranquilidad. Si
            dentro de los 7 días notas que el material no es para ti, escríbenos y te devolvemos
            el 100% de tu dinero, sin preguntas ni letra pequeña.
          </p>
          <p className="mt-4 text-xs font-bold">
            El pago se procesa en un entorno cifrado y tus datos de pago nunca quedan con nosotras.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-2xl px-4 py-8 sm:px-5 sm:py-10">
        <h2 className="text-center text-xl sm:text-3xl">Preguntas frecuentes</h2>
        <div className="mt-6 space-y-3">
          {FAQ.map((item) => (
            <details key={item.p} className="card-soft px-4 py-4 sm:px-5">
              <summary className="cursor-pointer font-display text-sm font-extrabold sm:text-base">
                {item.p}
              </summary>
              <p className="mt-2 text-sm text-muted-foreground">{item.r}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 pb-10 pt-10 text-sm text-muted-foreground sm:px-5">
        <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3">
          <div>
            <p className="font-display text-base font-extrabold text-foreground">
              365 Días de Velas Rentables
            </p>
            <p className="mt-2 text-xs">
              Guía completa anual para artesanas que quieren crear velas modernas y transformar su
              pasión en un negocio rentable durante todo el año.
            </p>
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-foreground">
              Seguridad y confianza
            </p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>Pago procesado de forma segura</li>
              <li>Garantía de 7 días</li>
              <li>Tarjeta y medios locales</li>
              <li>+2.400 alumnas</li>
            </ul>
          </div>
          <div>
            <p className="font-display text-sm font-extrabold text-foreground">Contacto y soporte</p>
            <ul className="mt-2 space-y-1 text-xs">
              <li>soporte@365velas.com</li>
              <li>@365velaslucrativas</li>
              <li>Respuesta en hasta 24h hábiles</li>
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-8 max-w-5xl text-[11px] leading-relaxed">
          <strong>Aviso legal:</strong> este es un producto digital (guía en formato de contenido
          online). Los resultados varían según el esfuerzo, la dedicación y la aplicación de cada
          persona. No garantizamos ganancias financieras específicas. Este sitio no está afiliado a
          Facebook/Meta y el contenido aquí presentado es responsabilidad exclusiva de la autora.
        </p>
        <p className="mx-auto mt-4 max-w-5xl text-[11px]">
          © 2026 365 Días de Velas Rentables. Todos los derechos reservados. · Términos de uso ·
          Política de privacidad
        </p>
      </footer>
    </div>
  );
}

function ElegirPais() {
  return (
    <div className="card-soft mx-auto mt-8 max-w-sm p-6 text-center">
      <p className="text-sm text-muted-foreground">
        Dinos desde dónde nos ves para mostrarte el precio en tu moneda.
      </p>
      <Link
        to="/"
        className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-extrabold uppercase text-primary-foreground"
      >
        Elegir mi país
      </Link>
    </div>
  );
}

function PrecioBloque({ pais }: { pais: Pais | null }) {
  if (!pais) return <ElegirPais />;

  return (
    <div className="card-soft mx-auto mt-8 max-w-sm p-6 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
        {pais.bandera} Precio para {pais.nombre}
      </p>
      <p className="mt-2 text-sm text-muted-foreground line-through">{pais.precioAntes}</p>
      <p className="font-display text-4xl font-extrabold text-gold sm:text-5xl">{pais.precio}</p>
      <p className="mt-1 text-xs text-muted-foreground">o {pais.cuotas}</p>
      <BotonPlanes className="mt-5 inline-flex w-full">
        ¡Quiero mi guía 365 días ahora!
      </BotonPlanes>
      <p className="mt-3 text-[11px] text-muted-foreground">
        Pago seguro • Garantía de 7 días • Acceso inmediato
      </p>
      <Link to="/" className="mt-3 inline-block text-[11px] underline text-muted-foreground">
        Cambiar de país
      </Link>
    </div>
  );
}
