import Image from 'next/image';

export const metadata = {
  title: 'Nosotros | Repostería Minerva',
  description:
    'Conoce la historia, misión y visión de Repostería Minerva, tu pastelería artesanal de confianza.',
};

const values = [
  {
    icon: '🌾',
    title: 'Calidad en cada ingrediente',
    desc: 'Seleccionamos materias primas de alta calidad: mantequilla europea, cacao fino, vainilla natural y frutas de temporada. La diferencia se nota desde el primer bocado.',
  },
  {
    icon: '✨',
    title: 'Artesanía con pasión',
    desc: 'Cada pieza es elaborada a mano, con técnicas de repostería francesa y mexicana fusionadas en recetas propias que hemos perfeccionado a lo largo de los años.',
  },
  {
    icon: '💛',
    title: 'Experiencia personalizada',
    desc: 'Nos tomamos el tiempo de entender cada pedido, adaptar sabores y diseños, para que cada cliente reciba exactamente lo que imaginó para su ocasión especial.',
  },
  {
    icon: '🌱',
    title: 'Compromiso con la comunidad',
    desc: 'Preferimos proveedores locales y de temporada, apoyando a productores regionales y reduciendo nuestra huella ambiental con cada hornada.',
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* ── Hero nosotros ────────────────────────────────── */}
      <div className="relative bg-minerva-800 pt-28 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1578985545-bf591da96dcb?w=1200&q=60"
            alt="Fondo Minerva"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-minerva-400 text-sm uppercase tracking-widest font-body mb-3">
            Nuestra historia
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-minerva-100 leading-tight">
            Hechos con amor,<br />
            <span className="italic text-minerva-300">servidos con orgullo</span>
          </h1>
        </div>
      </div>

      {/* ── Historia ─────────────────────────────────────── */}
      <section className="section bg-minerva-50">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-14 items-center">
          <div className="space-y-5">
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body">
              Cómo comenzamos
            </p>
            <h2 className="font-display text-3xl text-minerva-900">
              Desde una cocina familiar
            </h2>
            <div className="space-y-4 text-minerva-600 text-sm font-body leading-relaxed">
              <p>
                Repostería Minerva nació hace más de cinco años en la cocina de nuestra
                fundadora, Minerva, impulsada por una pasión profunda por los sabores de
                la infancia y el deseo de compartirlos con el mundo. Lo que empezó como
                encargos para familiares y amigos pronto se convirtió en una pequeña
                empresa local muy querida en Guadalajara.
              </p>
              <p>
                Con cada pedido aprendimos algo nuevo: que el detalle importa, que el
                tiempo no se puede apresurar cuando se trabaja con masa fermentada, y
                que la sonrisa de un cliente al abrir su caja es la mejor recompensa.
                Esa filosofía sigue guiando cada hornada que sale de nuestro taller.
              </p>
              <p>
                Hoy ofrecemos más de 30 productos que combinan técnicas de repostería
                francesa con los sabores que más amamos en México, siempre fieles a la
                receta original: ingredientes honestos, manos cuidadosas y mucho amor.
              </p>
            </div>
          </div>
          {/* Image */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-lg img-zoom">
            <Image
              src="https://images.unsplash.com/photo-1551024739-78a5dd9dbfbd?w=600&q=80"
              alt="Historia de Repostería Minerva"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Misión y Visión ───────────────────────────────── */}
      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Misión */}
            <div className="bg-minerva-50 rounded-2xl p-8 border border-minerva-100">
              <div className="w-10 h-10 rounded-full bg-minerva-200 flex items-center justify-center mb-5">
                <span className="text-lg">🎯</span>
              </div>
              <h3 className="font-display text-2xl text-minerva-900 mb-3">Misión</h3>
              <p className="text-minerva-600 text-sm font-body leading-relaxed">
                Elaborar productos de repostería artesanal de alta calidad que conviertan
                cada ocasión en un momento memorable. Nos comprometemos a usar ingredientes
                selectos, técnicas cuidadosas y un servicio cercano que refleje el cariño
                que ponemos en cada pieza que sale de nuestro taller.
              </p>
            </div>

            {/* Visión */}
            <div className="bg-minerva-800 rounded-2xl p-8">
              <div className="w-10 h-10 rounded-full bg-minerva-700 flex items-center justify-center mb-5">
                <span className="text-lg">🌟</span>
              </div>
              <h3 className="font-display text-2xl text-minerva-100 mb-3">Visión</h3>
              <p className="text-minerva-300 text-sm font-body leading-relaxed">
                Ser reconocida como la repostería artesanal de referencia en Jalisco,
                expandiendo nuestra presencia digital y física para llevar nuestros sabores
                a más hogares y celebraciones. Aspiramos a crecer sin perder nuestra esencia:
                el toque personal, la calidad artesanal y el amor por el oficio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Valores ───────────────────────────────────────── */}
      <section className="section bg-minerva-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body mb-1">
              Lo que nos define
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-minerva-900">
              Nuestros valores
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-7 border border-minerva-100 flex gap-5 card-lift"
              >
                <span className="text-3xl shrink-0">{icon}</span>
                <div>
                  <h4 className="font-display text-lg text-minerva-900 mb-1">{title}</h4>
                  <p className="text-sm text-minerva-500 font-body leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Galería del proceso ───────────────────────────── */}
      <section className="section bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-10">
            <p className="text-minerva-500 text-sm uppercase tracking-widest font-body mb-1">
              Nuestro proceso
            </p>
            <h2 className="font-display text-3xl text-minerva-900">
              De la cocina a tu mesa
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                src: 'https://images.unsplash.com/photo-1464349153174-cad4f1700e5a?w=400&q=80',
                label: 'Selección de ingredientes',
              },
              {
                src: 'https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=400&q=80',
                label: 'Elaboración artesanal',
              },
              {
                src: 'https://images.unsplash.com/photo-1467308163082-effd888ef9b3?w=400&q=80',
                label: 'Decoración y detalle',
              },
              {
                src: 'https://images.unsplash.com/photo-1578985545-bf591da96dcb?w=400&q=80',
                label: 'Listo para ti',
              },
            ].map(({ src, label }) => (
              <div key={label} className="space-y-2">
                <div className="relative aspect-square rounded-xl overflow-hidden img-zoom shadow-sm">
                  <Image
                    src={src}
                    alt={label}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-center text-minerva-500 font-body">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="py-20 bg-minerva-100">
        <div className="max-w-xl mx-auto px-6 text-center space-y-5">
          <h2 className="font-display text-3xl text-minerva-900">
            ¿Lista para endulzar tu próxima ocasión?
          </h2>
          <p className="text-minerva-600 text-sm font-body">
            Escríbenos y con gusto te asesoramos sobre el pedido perfecto.
          </p>
          <a
            href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20especial."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 rounded-full bg-minerva-800 text-minerva-50 text-sm font-medium hover:bg-minerva-900 transition-colors"
          >
            Contáctanos por WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
