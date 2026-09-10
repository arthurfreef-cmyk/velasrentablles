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

// Precios alineados con el checkout (Mundpay), que convierte desde USD.
// Paquete completo: USD 5,90. Paquete esencial: USD 2,99.
export const PAISES: Record<PaisId, Pais> = {
  mx: {
    id: "mx",
    nombre: "México",
    bandera: "🇲🇽",
    moneda: "MXN",
    precio: "MX$99,86",
    precioAntes: "MX$499",
    cuotas: "3 pagos de MX$33,29",
    precioEsencial: "MX$50,61",
    precioEsencialAntes: "MX$253",
    cuotasEsencial: "3 pagos de MX$16,87",
  },
  co: {
    id: "co",
    nombre: "Colombia",
    bandera: "🇨🇴",
    moneda: "COP",
    precio: "$18.451 COP",
    precioAntes: "$92.255 COP",
    cuotas: "3 pagos de $6.150 COP",
    precioEsencial: "$9.351 COP",
    precioEsencialAntes: "$46.755 COP",
    cuotasEsencial: "3 pagos de $3.117 COP",
  },
  pe: {
    id: "pe",
    nombre: "Perú",
    bandera: "🇵🇪",
    moneda: "PEN",
    precio: "S/ 19,79",
    precioAntes: "S/ 98,95",
    cuotas: "3 pagos de S/ 6,60",
    precioEsencial: "S/ 10,03",
    precioEsencialAntes: "S/ 50,15",
    cuotasEsencial: "3 pagos de S/ 3,34",
  },
  ar: {
    id: "ar",
    nombre: "Argentina",
    bandera: "🇦🇷",
    moneda: "ARS",
    precio: "$8.910 ARS",
    precioAntes: "$44.550 ARS",
    cuotas: "3 pagos de $2.970 ARS",
    precioEsencial: "$4.515 ARS",
    precioEsencialAntes: "$22.575 ARS",
    cuotasEsencial: "3 pagos de $1.505 ARS",
  },
  cl: {
    id: "cl",
    nombre: "Chile",
    bandera: "🇨🇱",
    moneda: "CLP",
    precio: "$5.512 CLP",
    precioAntes: "$27.560 CLP",
    cuotas: "3 pagos de $1.837 CLP",
    precioEsencial: "$2.793 CLP",
    precioEsencialAntes: "$13.965 CLP",
    cuotasEsencial: "3 pagos de $931 CLP",
  },
  es: {
    id: "es",
    nombre: "España",
    bandera: "🇪🇸",
    moneda: "EUR",
    precio: "5,07 €",
    precioAntes: "25,35 €",
    cuotas: "3 pagos de 1,69 €",
    precioEsencial: "2,57 €",
    precioEsencialAntes: "12,85 €",
    cuotasEsencial: "3 pagos de 0,86 €",
  },
};

export const LISTA_PAISES = Object.values(PAISES);

export const CHECKOUT_URL =
  "https://pay.mycheckoutt.com/01a0811c-bff8-704b-82a5-34073e8ca841";

export function esPaisId(valor: string | null | undefined): valor is PaisId {
  return !!valor && valor in PAISES;
}
