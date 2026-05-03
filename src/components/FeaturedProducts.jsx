import Link from 'next/link';
import ProductCard from './ProductCard';
import { featuredProducts } from '@/data/products';

export default function FeaturedProducts() {
  return (
    <section className="section bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body mb-1">
              Nuestra selección
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-minerva-900">
              Favoritos del catálogo
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="shrink-0 text-sm text-minerva-600 hover:text-minerva-800 underline underline-offset-4 font-body transition-colors"
          >
            Ver todos los productos →
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
