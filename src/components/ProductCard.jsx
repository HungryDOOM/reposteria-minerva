import Image from 'next/image';

const badgeClass = {
  Favorito: 'badge badge-fav',
  Nuevo:    'badge badge-new',
  Promo:    'badge badge-promo',
};

export default function ProductCard({ product, onOrder }) {
  const { name, category, price, description, image, badge } = product;

  const handleOrder = () => {
    const msg = encodeURIComponent(
      `Hola Minerva 👋, me interesa el siguiente producto:\n\n🍰 *${name}*\nPrecio: $${price} MXN\n\n¿Podrían darme más información?`
    );
    window.open(`https://wa.me/521234567890?text=${msg}`, '_blank');
  };

  return (
    <article className="group bg-white rounded-2xl overflow-hidden card-lift border border-minerva-100">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {badge && (
          <div className="absolute top-3 left-3">
            <span className={badgeClass[badge] ?? 'badge'}>{badge}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-minerva-400 font-body uppercase tracking-wider">{category}</p>
            <h3 className="font-display text-lg text-minerva-900 leading-tight">{name}</h3>
          </div>
          <p className="font-display text-xl text-minerva-700 whitespace-nowrap">
            ${price.toLocaleString()}<span className="text-xs text-minerva-400 ml-1">MXN</span>
          </p>
        </div>

        <p className="text-sm text-minerva-500 font-body leading-relaxed line-clamp-2">
          {description}
        </p>

        <button
          className="w-full py-2.5 rounded-xl bg-minerva-100 text-minerva-700 text-sm font-medium hover:bg-minerva-700 hover:text-minerva-50 transition-colors duration-200"
        >
          Pedir por WhatsApp
        </button>
      </div>
    </article>
  );
}
