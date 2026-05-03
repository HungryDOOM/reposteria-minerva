'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import ProductCard from '@/components/ProductCard';
import { products, categories } from '@/data/products';

function CatalogoContent() {
  const searchParams = useSearchParams();
  const initialCat   = searchParams.get('categoria') || 'Todos';

  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const cat = searchParams.get('categoria') || 'Todos';
    setActiveCategory(cat);
  }, [searchParams]);

  const filtered = products.filter((p) => {
    const matchCat    = activeCategory === 'Todos' || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar producto…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-72 px-4 py-2.5 rounded-xl border border-minerva-200 bg-white text-sm text-minerva-800 placeholder:text-minerva-400 outline-none focus:ring-2 focus:ring-minerva-400 transition"
        />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-body transition-colors duration-200 ${
              activeCategory === cat
                ? 'bg-minerva-700 text-minerva-50'
                : 'bg-minerva-100 text-minerva-600 hover:bg-minerva-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-xs text-minerva-400 font-body mb-6">
        {filtered.length} {filtered.length === 1 ? 'producto' : 'productos'}
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="font-display text-2xl text-minerva-300">Sin resultados</p>
          <p className="text-minerva-400 text-sm mt-2 font-body">
            Intenta con otra búsqueda o categoría.
          </p>
        </div>
      )}
    </div>
  );
}

export default function CatalogoPage() {
  return (
    <>
      {/* Page header */}
      <div className="bg-minerva-800 pt-28 pb-14 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-minerva-400 text-sm uppercase tracking-widest font-body mb-2">
            Repostería Minerva
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-minerva-100">
            Catálogo completo
          </h1>
          <p className="text-minerva-400 mt-3 text-sm font-body max-w-md">
            Explora nuestros 30 productos artesanales. Todos elaborados a pedido,
            frescos y con ingredientes selectos.
          </p>
        </div>
      </div>

      {/* Products */}
      <section className="py-12 bg-minerva-50 min-h-screen">
        <Suspense fallback={<div className="text-center py-20 text-minerva-400">Cargando…</div>}>
          <CatalogoContent />
        </Suspense>
      </section>
    </>
  );
}
