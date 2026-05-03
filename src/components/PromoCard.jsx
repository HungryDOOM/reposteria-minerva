import Image from 'next/image';

export default function PromoCard({ promo }) {
  const { title, subtitle, description, discount, validUntil, image, tag } = promo;

  const formattedDate = new Date(validUntil + 'T12:00:00').toLocaleDateString('es-MX', {
    day:   'numeric',
    month: 'long',
    year:  'numeric',
  });

  const whatsappMsg = encodeURIComponent(
    `Hola Minerva 👋, estoy interesado/a en la promoción:\n\n🎉 *${title}* – ${subtitle}\n\n¿Podrían darme más detalles?`
  );

  return (
    <article className="bg-white rounded-2xl overflow-hidden card-lift border border-minerva-100 flex flex-col">
      {/* Image */}
      <div className="relative aspect-video overflow-hidden img-zoom">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
        {/* Discount badge */}
        <div className="absolute top-4 right-4 bg-minerva-800 text-minerva-100 rounded-full px-3 py-1 text-sm font-display font-semibold shadow-md">
          {discount}
        </div>
        <div className="absolute top-4 left-4">
          <span className="badge">{tag}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 space-y-3">
        <div>
          <p className="text-minerva-400 text-xs font-body uppercase tracking-widest">{subtitle}</p>
          <h3 className="font-display text-xl text-minerva-900 mt-0.5">{title}</h3>
        </div>

        <p className="text-sm text-minerva-500 font-body leading-relaxed flex-1">{description}</p>

        <div className="flex items-center justify-between pt-2 border-t border-minerva-100">
          <p className="text-xs text-minerva-400 font-body">
            Válido hasta: <span className="text-minerva-600">{formattedDate}</span>
          </p>
        </div>

        <a
          href={`https://wa.me/521234567890?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center py-2.5 rounded-xl bg-minerva-100 text-minerva-700 text-sm font-medium hover:bg-minerva-700 hover:text-minerva-50 transition-colors duration-200"
        >
          Aprovechar promoción
        </a>
      </div>
    </article>
  );
}
