import Hero from '@/components/Hero';
import FeaturedProducts from '@/components/FeaturedProducts';
import InstagramSection from '@/components/InstagramSection';
import Link from 'next/link';
import Image from 'next/image';
import { promotions } from '@/data/promotions';

export default function HomePage() {
  const featuredPromo = promotions[0];

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────── */}
      <Hero />

      {/* ── Categorías visuales ───────────────────────────── */}
      <section className="section bg-minerva-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body mb-1">
              Explora
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-minerva-900">
              Nuestras categorías
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: 'Pasteles',
                img: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80',
              },
              {
                label: 'Cupcakes',
                img: 'https://images.unsplash.com/photo-1555420460-5551f716b44c?w=500&q=80',
              },
              {
                label: 'Galletas',
                img: 'https://images.unsplash.com/photo-1608829964600-07b76da61590?w=500&q=80',
              },
              {
                label: 'Tartas',
                img: 'https://images.unsplash.com/photo-1624299831638-82c15fcafd2b?w=500&q=80',
              },
            ].map(({ label, img }) => (
              <Link
                key={label}
                href={`/catalogo?categoria=${label}`}
                className="group relative aspect-square rounded-2xl overflow-hidden img-zoom block shadow-sm"
              >
                <Image
                  src={img}
                  alt={label}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-minerva-900/70 via-minerva-900/20 to-transparent" />
                <span className="absolute bottom-4 left-0 right-0 text-center font-display text-white text-lg group-hover:scale-105 transition-transform duration-300">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Productos destacados ───────────────────────────── */}
      <FeaturedProducts />

      {/* ── Promo banner ──────────────────────────────────── */}
      <section className="section bg-minerva-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* Text */}
            <div className="space-y-5">
              <span className="badge badge-promo">{featuredPromo.tag}</span>
              <h2 className="font-display text-3xl sm:text-4xl text-minerva-100 leading-snug">
                {featuredPromo.title}
              </h2>
              <p className="font-display text-5xl text-minerva-300">{featuredPromo.discount}</p>
              <p className="text-minerva-300 text-sm leading-relaxed font-body">
                {featuredPromo.description}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`https://wa.me/521234567890?text=${encodeURIComponent(
                    `Hola Minerva, me interesa la promo: ${featuredPromo.title}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-minerva-400 text-white text-sm font-medium hover:bg-minerva-300 transition-colors"
                >
                  Aprovechar ahora
                </a>
                <Link
                  href="/promociones"
                  className="px-6 py-3 rounded-full border border-minerva-600 text-minerva-300 text-sm font-medium hover:bg-minerva-700 transition-colors"
                >
                  Ver todas las promos
                </Link>
              </div>
            </div>
            {/* Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-zoom hidden md:block shadow-xl">
              <Image
                src={featuredPromo.image}
                alt={featuredPromo.title}
                fill
                sizes="50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Por qué elegirnos ─────────────────────────────── */}
      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body mb-1">
              Nuestra promesa
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-minerva-900">
              ¿Por qué Minerva?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: '🌾',
                title: 'Ingredientes selectos',
                desc: 'Usamos harina de trigo premium, mantequilla europea, cacao de origen y frutas frescas de temporada en cada receta.',
              },
              {
                icon: '🤝',
                title: 'Hecho con amor',
                desc: 'Cada pieza sale de nuestras manos con atención al detalle, cuidando presentación y sabor en cada pedido.',
              },
              {
                icon: '📦',
                title: 'Pedidos a tiempo',
                desc: 'Coordinamos la entrega contigo para que tu celebración o evento cuente siempre con postres frescos y puntuales.',
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="text-center p-6 rounded-2xl bg-minerva-50 border border-minerva-100 hover:border-minerva-200 transition-colors"
              >
                <span className="text-4xl block mb-4">{icon}</span>
                <h3 className="font-display text-lg text-minerva-800 mb-2">{title}</h3>
                <p className="text-sm text-minerva-500 font-body leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Instagram ─────────────────────────────────────── */}
      <InstagramSection />

      {/* ── CTA final ─────────────────────────────────────── */}
      <section className="py-20 bg-minerva-100">
        <div className="max-w-2xl mx-auto px-6 text-center space-y-5">
          <h2 className="font-display text-3xl sm:text-4xl text-minerva-900">
            ¿Tienes un pedido especial?
          </h2>
          <p className="text-minerva-600 font-body text-sm leading-relaxed">
            Bodas, bautizos, cumpleaños o simplemente porque sí. Cuéntanos tu idea y
            creamos algo único para ti.
          </p>
          <a
            href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20tengo%20un%20pedido%20especial%20y%20me%20gustar%C3%ADa%20platicarlo%20con%20ustedes."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 rounded-full bg-minerva-800 text-minerva-50 text-sm font-medium hover:bg-minerva-900 transition-colors duration-200"
          >
            Escribirnos por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
