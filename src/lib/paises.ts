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

// Precios del Plan Completo según los importes informados en el checkout.
export const PAISES: Record<PaisId, Pais> = {
  mx: {
    id: "mx",
    nombre: "México",
    bandera: "🇲🇽",
    moneda: "MXN",
    precio: "MX$312,04",
    precioAntes: "MX$1.267,73",
    cuotas: "3 pagos de MX$104,01",
    precioEsencial: "MX$115,96",
    precioEsencialAntes: "MX$579,81",
    cuotasEsencial: "3 pagos de MX$38,65",
  },
  co: {
    id: "co",
    nombre: "Colombia",
    bandera: "🇨🇴",
    moneda: "COP",
    precio: "$47.507 COP",
    precioAntes: "$225.148 COP",
    cuotas: "3 pagos de $15.836 COP",
    precioEsencial: "$20.595 COP",
    precioEsencialAntes: "$102.974 COP",
    cuotasEsencial: "3 pagos de $6.865 COP",
  },
  pe: {
    id: "pe",
    nombre: "Perú",
    bandera: "🇵🇪",
    moneda: "PEN",
    precio: "S/ 49,00",
    precioAntes: "S/ 224,04",
    cuotas: "3 pagos de S/ 16,33",
    precioEsencial: "S/ 20,49",
    precioEsencialAntes: "S/ 102,47",
    cuotasEsencial: "3 pagos de S/ 6,83",
  },
  ar: {
    id: "ar",
    nombre: "Argentina",
    bandera: "🇦🇷",
    moneda: "ARS",
    precio: "$24.799 ARS",
    precioAntes: "$103.256 ARS",
    cuotas: "3 pagos de $8.266 ARS",
    precioEsencial: "$9.445 ARS",
    precioEsencialAntes: "$47.226 ARS",
    cuotasEsencial: "3 pagos de $3.148 ARS",
  },
  cl: {
    id: "cl",
    nombre: "Chile",
    bandera: "🇨🇱",
    moneda: "CLP",
    precio: "$16.734 CLP",
    precioAntes: "$66.640 CLP",
    cuotas: "3 pagos de $5.578 CLP",
    precioEsencial: "$6.096 CLP",
    precioEsencialAntes: "$30.479 CLP",
    cuotasEsencial: "3 pagos de $2.032 CLP",
  },
  es: {
    id: "es",
    nombre: "España",
    bandera: "🇪🇸",
    moneda: "EUR",
    precio: "14,56 €",
    precioAntes: "58,90 €",
    cuotas: "3 pagos de 4,85 €",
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
