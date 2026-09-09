export type PaisId = "mx" | "co" | "pe" | "ar" | "cl";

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

// Paquete completo: USD 5,90 convertido. Paquete esencial: ~USD 2,99.
export const PAISES: Record<PaisId, Pais> = {
  mx: {
    id: "mx",
    nombre: "México",
    bandera: "🇲🇽",
    moneda: "MXN",
    precio: "MX$109",
    precioAntes: "MX$549",
    cuotas: "3 pagos de MX$36",
    precioEsencial: "MX$55",
    precioEsencialAntes: "MX$199",
    cuotasEsencial: "3 pagos de MX$18",
  },
  co: {
    id: "co",
    nombre: "Colombia",
    bandera: "🇨🇴",
    moneda: "COP",
    precio: "$23.900 COP",
    precioAntes: "$119.000 COP",
    cuotas: "3 pagos de $7.966 COP",
    precioEsencial: "$11.900 COP",
    precioEsencialAntes: "$45.000 COP",
    cuotasEsencial: "3 pagos de $3.966 COP",
  },
  pe: {
    id: "pe",
    nombre: "Perú",
    bandera: "🇵🇪",
    moneda: "PEN",
    precio: "S/ 21",
    precioAntes: "S/ 105",
    cuotas: "3 pagos de S/ 7",
    precioEsencial: "S/ 10",
    precioEsencialAntes: "S/ 39",
    cuotasEsencial: "3 pagos de S/ 3,5",
  },
  ar: {
    id: "ar",
    nombre: "Argentina",
    bandera: "🇦🇷",
    moneda: "ARS",
    precio: "$8.900 ARS",
    precioAntes: "$44.500 ARS",
    cuotas: "3 pagos de $2.966 ARS",
    precioEsencial: "$4.500 ARS",
    precioEsencialAntes: "$16.000 ARS",
    cuotasEsencial: "3 pagos de $1.500 ARS",
  },
  cl: {
    id: "cl",
    nombre: "Chile",
    bandera: "🇨🇱",
    moneda: "CLP",
    precio: "$5.590 CLP",
    precioAntes: "$27.900 CLP",
    cuotas: "3 pagos de $1.863 CLP",
    precioEsencial: "$2.790 CLP",
    precioEsencialAntes: "$9.900 CLP",
    cuotasEsencial: "3 pagos de $930 CLP",
  },
};

export const LISTA_PAISES = Object.values(PAISES);

export const CHECKOUT_URL =
  "https://pay.mycheckoutt.com/01a0811c-bff8-704b-82a5-34073e8ca841";

export function esPaisId(valor: string | null | undefined): valor is PaisId {
  return !!valor && valor in PAISES;
}
