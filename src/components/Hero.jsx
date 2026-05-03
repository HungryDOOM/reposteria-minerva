import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-minerva-50">
      {/* Background grain texture overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
          backgroundSize: '180px',
        }}
      />

      {/* Decorative circle */}
      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-32">
        {/* Text */}
        <div className="space-y-6 animate-fade-up">
          <p className="text-minerva-500 text-sm font-body font-medium uppercase tracking-widest">
            Repostería artesanal · Guadalajara
          </p>
          <h1 className="font-display text-5xl sm:text-6xl leading-tight text-minerva-900">
            El dulce arte
            <br />
            <span className="italic text-minerva-600">hecho para ti</span>
          </h1>
          <p className="text-minerva-600 text-base leading-relaxed max-w-md font-body">
            En Minerva elaboramos cada postre con ingredientes cuidadosamente seleccionados
            y una técnica apasionada. Desde pasteles de celebración hasta detalles del
            día a día, hacemos cada bocado memorable.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/catalogo"
              className="px-6 py-3 rounded-full bg-minerva-700 text-minerva-50 text-sm font-medium hover:bg-minerva-800 transition-colors duration-200"
            >
              Ver catálogo
            </Link>
            <a
              href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full border border-minerva-400 text-minerva-700 text-sm font-medium hover:bg-minerva-100 transition-colors duration-200"
            >
              Hacer pedido
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 pt-4 border-t border-minerva-200">
            {[
              { value: '5+', label: 'Años de experiencia' },
              { value: '30+', label: 'Productos del catálogo' },
              { value: '500+', label: 'Clientes felices' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-display text-2xl text-minerva-800">{value}</p>
                <p className="text-xs text-minerva-500 font-body">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image collage */}
        <div className="hidden md:grid grid-cols-2 gap-3">
          <div className="space-y-3">
            <div className="rounded-2xl overflow-hidden aspect-[3/4] img-zoom shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80"
                alt="Pastel de chocolate Minerva"
                width={400}
                height={533}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square img-zoom shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1555420460-5551f716b44c?w=500&q=80"
                alt="Cupcakes Minerva"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="space-y-3 mt-8">
            <div className="rounded-2xl overflow-hidden aspect-square img-zoom shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1608829964600-07b76da61590?w=500&q=80"
                alt="Galletas artesanales Minerva"
                width={400}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[3/4] img-zoom shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1624299831638-82c15fcafd2b?w=500&q=80"
                alt="Tartas Minerva"
                width={400}
                height={533}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
