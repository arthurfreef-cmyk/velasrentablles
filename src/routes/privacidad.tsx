import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: [
      { title: "Política de privacidad | 365 Días de Velas Rentables" },
      { name: "description", content: "Información sobre privacidad y tecnologías utilizadas en este sitio." },
    ],
  }),
  component: Privacidad,
});

function Privacidad() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-10 sm:py-16">
      <Link to="/" className="text-sm text-muted-foreground underline">Volver al inicio</Link>
      <h1 className="mt-6 text-3xl font-extrabold">Política de privacidad</h1>
      <p className="mt-3 text-sm text-muted-foreground">Última actualización: diciembre de 2026</p>

      <section className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <div>
          <h2 className="font-bold text-foreground">1. Alcance</h2>
          <p className="mt-2">Esta página describe, de forma general, cómo se utilizan los datos y tecnologías de medición cuando visitas el sitio 365 Días de Velas Rentables.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">2. Información de navegación</h2>
          <p className="mt-2">El sitio puede utilizar almacenamiento local del navegador para recordar el país seleccionado y tecnologías de medición y publicidad, como Meta Pixel y UTMify, para comprender el origen de las visitas y medir el rendimiento de las campañas. Estas herramientas pueden tratar identificadores técnicos y datos de navegación conforme a sus propias políticas.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">3. Pagos</h2>
          <p className="mt-2">La compra se completa en el checkout de Hotmart. Los datos de pago se introducen en la plataforma de checkout y son tratados conforme a las condiciones y políticas de privacidad de Hotmart. Este sitio no solicita los datos completos de tu tarjeta.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">4. Uso de la información</h2>
          <p className="mt-2">La información técnica disponible puede utilizarse para mantener el funcionamiento del sitio, recordar la selección de país y medir visitas y campañas publicitarias. No introduzcas información personal sensible en los campos o canales que no estén destinados a ello.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">5. Tus opciones</h2>
          <p className="mt-2">Puedes administrar o eliminar el almacenamiento local y las cookies desde la configuración de tu navegador. También puedes consultar las políticas de privacidad de los proveedores de medición y del procesador de pagos que intervienen en tu visita o compra.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">6. Contacto</h2>
          <p className="mt-2">Para consultas relacionadas con el contenido o el soporte del producto, escribe a <a className="underline text-foreground" href="mailto:soporte@365velas.com">soporte@365velas.com</a>.</p>
        </div>
      </section>
      <p className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">365 Días de Velas Rentables · Producto digital.</p>
    </main>
  );
}
