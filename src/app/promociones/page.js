import PromoCard from '@/components/PromoCard';
import { promotions } from '@/data/promotions';

export const metadata = {
  title: 'Promociones | Repostería Minerva',
  description:
    'Descubre las promociones y ofertas especiales de Repostería Minerva. Combos, descuentos y mucho más.',
};

export default function PromocionesPage() {
  return (
    <>
      {/* ── Page header ──────────────────────────────────── */}
      <div className="bg-minerva-800 pt-28 pb-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-minerva-400 text-sm uppercase tracking-widest font-body mb-2">
            Ofertas del mes
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-minerva-100">
            Promociones
          </h1>
          <p className="text-minerva-400 mt-3 text-sm font-body max-w-md">
            Descuentos y combos especiales disponibles por tiempo limitado.
            Escríbenos por WhatsApp para aprovecharlos.
          </p>
        </div>
      </div>

      {/* ── Promos grid ──────────────────────────────────── */}
      <section className="py-16 bg-minerva-50 min-h-screen">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-8">
            {promotions.map((promo) => (
              <PromoCard key={promo.id} promo={promo} />
            ))}
          </div>

          {/* Nota */}
          <div className="mt-14 bg-minerva-100 rounded-2xl p-8 text-center max-w-2xl mx-auto">
            <span className="text-3xl block mb-3">📣</span>
            <h3 className="font-display text-xl text-minerva-900 mb-2">
              ¿Quieres un precio especial en tu pedido?
            </h3>
            <p className="text-sm text-minerva-600 font-body mb-5">
              Para pedidos corporativos, eventos o volúmenes grandes, contáctanos
              directamente. Siempre buscamos la mejor opción para ti.
            </p>
            <a
              href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20quiero%20cotizar%20un%20pedido%20especial."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-7 py-3 rounded-full bg-minerva-800 text-minerva-50 text-sm font-medium hover:bg-minerva-900 transition-colors"
            >
              Solicitar cotización
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
