import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-minerva-900 text-minerva-200">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-minerva-400 flex items-center justify-center">
                <span className="text-minerva-900 text-xs font-display font-bold">M</span>
              </div>
              <span className="font-display text-xl font-semibold text-minerva-100">Minerva</span>
            </div>
            <p className="text-sm leading-relaxed text-minerva-400">
              Repostería artesanal elaborada con ingredientes selectos y mucho amor.
              Cada pieza es única, pensada para hacer especial cada momento.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-minerva-100 mb-4 text-sm uppercase tracking-widest">
              Navegación
            </h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/',             label: 'Inicio' },
                { href: '/catalogo',    label: 'Catálogo' },
                { href: '/promociones', label: 'Promociones' },
                { href: '/nosotros',    label: 'Nosotros' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-minerva-400 hover:text-minerva-200 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-minerva-100 mb-4 text-sm uppercase tracking-widest">
              Contacto
            </h4>
            <ul className="space-y-3 text-sm text-minerva-400">
              <li className="flex items-start gap-2">
                <span className="mt-0.5">📍</span>
                <span>Guadalajara, Jalisco, México</span>
              </li>
              <li className="flex items-center gap-2">
                {/* WhatsApp link — replace number */}
                <span>💬</span>
                <a
                  href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-minerva-200 transition-colors"
                >
                  WhatsApp Business
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span>📷</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-minerva-200 transition-colors"
                >
                  Instagram @reposteriaminerva
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-minerva-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-minerva-600">
          <span>© {year} Repostería Minerva. Todos los derechos reservados.</span>
          <span>Hecho con ♥ en Jalisco</span>
        </div>
      </div>
    </footer>
  );
}
