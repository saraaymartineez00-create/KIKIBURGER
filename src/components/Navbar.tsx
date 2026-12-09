import { Bookmark, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  savedCount: number;
  onOpenDrawer: () => void;
  onNavigateRadar: (tab: 'deals' | 'secret') => void;
}

export function Navbar({ savedCount, onOpenDrawer, onNavigateRadar }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRadarLink = (tab: 'deals' | 'secret', anchor: string) => {
    onNavigateRadar(tab);
    setMobileMenuOpen(false);
    const el = document.getElementById(anchor);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5FF]/90 backdrop-blur-md border-b border-purple-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#inicio"
          className="font-display text-xl font-bold tracking-tight bg-gradient-to-r from-[#7C3AED] via-[#C026D3] to-[#0891B2] bg-clip-text text-transparent whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
        >
          Bocado Rápido
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5B4678]">
          <a
            href="#radar"
            onClick={(e) => {
              e.preventDefault();
              handleRadarLink('deals', 'radar');
            }}
            className="hover:text-[#9333EA] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
          >
            Ofertas
          </a>
          <a
            href="#radar"
            onClick={(e) => {
              e.preventDefault();
              handleRadarLink('secret', 'radar');
            }}
            className="hover:text-[#DB2777] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DB2777]"
          >
            Menú Secreto
          </a>
          <a
            href="#recetas"
            className="hover:text-[#0D9488] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D9488]"
          >
            En Casa 15m
          </a>
          <a
            href="#despensa"
            className="hover:text-[#7C3AED] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
          >
            Despensa
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] via-[#A855F7] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] rounded-lg shadow-sm shadow-purple-300/60 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
          >
            <Bookmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mi Lista</span>
            <span className="font-mono-tabular text-xs bg-white/25 px-1.5 py-0.5 rounded">
              {savedCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#4C1D95] hover:text-[#7C3AED] rounded-lg border border-purple-200 bg-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-purple-200 bg-[#FAF5FF] px-4 py-3 flex flex-col gap-1"
        >
          <a
            href="#radar"
            onClick={(e) => {
              e.preventDefault();
              handleRadarLink('deals', 'radar');
            }}
            className="px-3 py-2.5 text-sm font-medium text-[#1F1135] hover:bg-purple-100 rounded-lg"
          >
            Ofertas y Cupones
          </a>
          <a
            href="#radar"
            onClick={(e) => {
              e.preventDefault();
              handleRadarLink('secret', 'radar');
            }}
            className="px-3 py-2.5 text-sm font-medium text-[#1F1135] hover:bg-pink-100 rounded-lg"
          >
            Menú Secreto
          </a>
          <a
            href="#recetas"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2.5 text-sm font-medium text-[#1F1135] hover:bg-teal-100 rounded-lg"
          >
            En Casa 15m
          </a>
          <a
            href="#despensa"
            onClick={() => setMobileMenuOpen(false)}
            className="px-3 py-2.5 text-sm font-medium text-[#1F1135] hover:bg-purple-100 rounded-lg"
          >
            Despensa Express
          </a>
        </nav>
      )}
    </header>
  );
}
