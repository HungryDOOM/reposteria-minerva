'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/',            label: 'Inicio' },
  { href: '/catalogo',   label: 'Catálogo' },
  { href: '/promociones', label: 'Promociones' },
  { href: '/nosotros',   label: 'Nosotros' },
];

export default function Navbar() {
  const pathname  = usePathname();
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-minerva-50/95 backdrop-blur-md shadow-sm border-b border-minerva-200/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          {/* Placeholder logo mark */}
          <div className="w-8 h-8 rounded-full bg-minerva-700 flex items-center justify-center shrink-0">
            <span className="text-minerva-100 text-xs font-display font-bold">M</span>
          </div>
          <span className="font-display text-lg font-semibold text-minerva-800 tracking-wide">
            Minerva
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`relative text-sm font-body transition-colors duration-200 ${
                  active
                    ? 'text-minerva-700 font-medium'
                    : 'text-minerva-600 hover:text-minerva-800'
                }`}
              >
                {label}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-minerva-500 rounded-full" />
                )}
              </Link>
            );
          })}
          <a
            href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido."
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-4 py-2 rounded-full bg-minerva-700 text-minerva-50 text-sm font-medium hover:bg-minerva-800 transition-colors duration-200"
          >
            Pedir ahora
          </a>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-1.5 p-1"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-px w-6 bg-minerva-800 transition-transform duration-300 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-px w-6 bg-minerva-800 transition-opacity duration-300 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-px w-6 bg-minerva-800 transition-transform duration-300 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? 'max-h-80' : 'max-h-0'
        } bg-minerva-50/98 backdrop-blur-md border-b border-minerva-200/50`}
      >
        <nav className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm py-1 border-b border-minerva-100 ${
                pathname === href
                  ? 'text-minerva-700 font-medium'
                  : 'text-minerva-600'
              }`}
            >
              {label}
            </Link>
          ))}
          <a
            href="https://wa.me/521234567890?text=Hola%20Minerva%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 w-fit px-5 py-2 rounded-full bg-minerva-700 text-minerva-50 text-sm font-medium"
          >
            Pedir ahora
          </a>
        </nav>
      </div>
    </header>
  );
}
