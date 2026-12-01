import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: [
      { title: "Términos de uso | 365 Días de Velas Rentables" },
      { name: "description", content: "Condiciones generales de uso del sitio y del producto digital." },
    ],
  }),
  component: Terminos,
});

function Terminos() {
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-10 sm:py-16">
      <Link to="/" className="text-sm text-muted-foreground underline">Volver al inicio</Link>
      <h1 className="mt-6 text-3xl font-extrabold">Términos de uso</h1>
      <p className="mt-3 text-sm text-muted-foreground">Última actualización: diciembre de 2026</p>

      <section className="mt-8 space-y-5 text-sm leading-relaxed text-muted-foreground">
        <div>
          <h2 className="font-bold text-foreground">1. Naturaleza del producto</h2>
          <p className="mt-2">365 Días de Velas Rentables es un producto digital. No se envía un producto físico. El contenido se ofrece en formato digital y el acceso se proporciona después de la confirmación del pago, siguiendo las instrucciones enviadas al comprador.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">2. Información de la oferta</h2>
          <p className="mt-2">Antes de finalizar la compra, revisa el contenido incluido, el precio mostrado para tu país, la moneda, los medios de pago y cualquier condición presentada en el checkout de Hotmart. La selección de país en este sitio no genera ningún cobro.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">3. Pago y confirmación</h2>
          <p className="mt-2">El pago se realiza en el checkout de Hotmart, sujeto a los medios disponibles y a las condiciones de esa plataforma. La compra se considera confirmada cuando el procesador informa que el pago fue aprobado.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">4. Garantía y reembolsos</h2>
          <p className="mt-2">La oferta informa una garantía de 7 días. Consulta las condiciones y el procedimiento aplicable en los detalles de la compra y en la plataforma de Hotmart. Las solicitudes se gestionan conforme a las condiciones vigentes del producto y del procesador de pagos.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">5. Resultados</h2>
          <p className="mt-2">El material tiene fines educativos e informativos. Los resultados de producción y ventas dependen de factores individuales, como la práctica, la experiencia, los costos, el mercado y la dedicación. No se garantizan ingresos ni resultados financieros específicos.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">6. Uso del contenido</h2>
          <p className="mt-2">El acceso al material es para uso personal del comprador. No está permitida la reventa, distribución pública o reproducción del contenido completo sin autorización.</p>
        </div>
        <div>
          <h2 className="font-bold text-foreground">7. Soporte</h2>
          <p className="mt-2">Para consultas sobre el producto, escribe a <a className="underline text-foreground" href="mailto:soporte@365velas.com">soporte@365velas.com</a>.</p>
        </div>
      </section>
      <p className="mt-10 border-t border-border pt-5 text-xs text-muted-foreground">365 Días de Velas Rentables · Producto digital.</p>
    </main>
  );
}
