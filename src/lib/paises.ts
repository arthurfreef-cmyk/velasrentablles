export type PaisId = "mx" | "co" | "pe" | "ar" | "cl" | "es";

export type Pais = {
  id: PaisId;
  nombre: string;
  bandera: string;
  moneda: string;
  precio: string;
  precioAntes: string;
  cuotas: string;
  precioEsencial: string;
  precioEsencialAntes: string;
  cuotasEsencial: string;
};

// Precios de referencia convertidos desde USD con tipos de cambio del 29/11/2026.
// Plan Completo: USD 12,90. Plan Básico: USD 5,90.
// El checkout Mundpay procesa el importe en USD; los importes locales son orientativos.
export const PAISES: Record<PaisId, Pais> = {
  mx: {
    id: "mx",
    nombre: "México",
    bandera: "🇲🇽",
    moneda: "MXN",
    precio: "MX$253,55",
    precioAntes: "MX$1.267,73",
    cuotas: "3 pagos de MX$84,52",
    precioEsencial: "MX$115,96",
    precioEsencialAntes: "MX$579,81",
    cuotasEsencial: "3 pagos de MX$38,65",
  },
  co: {
    id: "co",
    nombre: "Colombia",
    bandera: "🇨🇴",
    moneda: "COP",
    precio: "$45.030 COP",
    precioAntes: "$225.148 COP",
    cuotas: "3 pagos de $15.010 COP",
    precioEsencial: "$20.595 COP",
    precioEsencialAntes: "$102.974 COP",
    cuotasEsencial: "3 pagos de $6.865 COP",
  },
  pe: {
    id: "pe",
    nombre: "Perú",
    bandera: "🇵🇪",
    moneda: "PEN",
    precio: "S/ 44,81",
    precioAntes: "S/ 224,04",
    cuotas: "3 pagos de S/ 14,94",
    precioEsencial: "S/ 20,49",
    precioEsencialAntes: "S/ 102,47",
    cuotasEsencial: "3 pagos de S/ 6,83",
  },
  ar: {
    id: "ar",
    nombre: "Argentina",
    bandera: "🇦🇷",
    moneda: "ARS",
    precio: "$20.651 ARS",
    precioAntes: "$103.256 ARS",
    cuotas: "3 pagos de $6.884 ARS",
    precioEsencial: "$9.445 ARS",
    precioEsencialAntes: "$47.226 ARS",
    cuotasEsencial: "3 pagos de $3.148 ARS",
  },
  cl: {
    id: "cl",
    nombre: "Chile",
    bandera: "🇨🇱",
    moneda: "CLP",
    precio: "$13.328 CLP",
    precioAntes: "$66.640 CLP",
    cuotas: "3 pagos de $4.443 CLP",
    precioEsencial: "$6.096 CLP",
    precioEsencialAntes: "$30.479 CLP",
    cuotasEsencial: "3 pagos de $2.032 CLP",
  },
  es: {
    id: "es",
    nombre: "España",
    bandera: "🇪🇸",
    moneda: "EUR",
    precio: "11,78 €",
    precioAntes: "58,90 €",
    cuotas: "3 pagos de 3,93 €",
    precioEsencial: "5,39 €",
    precioEsencialAntes: "26,94 €",
    cuotasEsencial: "3 pagos de 1,80 €",
  },
};

export const LISTA_PAISES = Object.values(PAISES);

export const CHECKOUT_URL =
  "https://pay.mycheckoutt.com/01a0811c-bff8-704b-82a5-34073e8ca841";

export function esPaisId(valor: string | null | undefined): valor is PaisId {
  return !!valor && valor in PAISES;
}
