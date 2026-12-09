import { ArrowRight, Flame } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/fastFoodData';

interface HeroSectionProps {
  dealsCount: number;
  hacksCount: number;
  recipesCount: number;
  onJumpToDeals: () => void;
}

export function HeroSection({
  dealsCount,
  hacksCount,
  recipesCount,
  onJumpToDeals,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="inicio" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-semibold text-[#9333EA] mb-4">
                Radar de ofertas · Menú secreto · Cocina en 15 minutos
              </p>

              <h1
                className="font-display font-bold text-[#1F1135] tracking-tight text-balance mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Disfruta tu antojo{' '}
                <span className="bg-gradient-to-r from-[#7C3AED] via-[#DB2777] to-[#0891B2] bg-clip-text text-transparent">
                  fuera o en casa
                </span>{' '}
                sin complicarte
              </h1>

              <p className="text-base sm:text-lg text-[#5B4678] leading-relaxed max-w-xl mb-8">
                Encuentra cupones 2x1 activos hoy, pide combinaciones del menú secreto paso a paso o prepara versiones caseras crujientes en menos de 15 minutos con temporizador y lista de compras automática.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#recetas"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] via-[#C026D3] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] rounded-lg shadow-md shadow-purple-300/60 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
              >
                <span>Ver recetas en 15 min</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onJumpToDeals}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-[#4C1D95] bg-white/90 hover:bg-purple-50 border border-purple-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C3AED]"
              >
                Explorar ofertas y hacks
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] rounded-2xl overflow-hidden border border-purple-200 bg-purple-100 shadow-lg shadow-purple-200/50">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Smash burger fantasía con pan brioche azul cielo, queso rosa fundido, papas violetas crujientes y salsa turquesa"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:h-full"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-purple-200 via-pink-100 to-cyan-100 text-[#1F1135] p-6">
                  <Flame className="w-10 h-10 text-[#C026D3]" />
                  <p className="font-display font-semibold text-lg text-center">
                    Bocado Rápido — Antojos y Recetas
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E0B36]/80 via-[#3B0764]/20 to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-white">
                <p className="text-sm font-medium">
                  Smash Burger Pan Azul &amp; Queso Rosa · 15 min totales
                </p>
                <a
                  href="#recetas"
                  className="text-xs font-semibold text-[#F9A8D4] underline underline-offset-4 hover:text-white whitespace-nowrap shrink-0"
                >
                  Ir a cocinar
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip below hero split */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-gradient-to-br from-white to-[#F3E8FF] border border-purple-200 rounded-xl p-5">
            <p className="text-xs font-medium text-[#6B21A8] mb-1">Cupones verificados</p>
            <p className="font-display text-2xl font-bold text-[#1F1135] font-mono-tabular">
              {dealsCount} activos
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-[#FCE7F3] border border-pink-200 rounded-xl p-5">
            <p className="text-xs font-medium text-[#9D174D] mb-1">Guías de menú secreto</p>
            <p className="font-display text-2xl font-bold text-[#1F1135] font-mono-tabular">
              {hacksCount} pedidos
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-[#CCFBF1] border border-teal-200 rounded-xl p-5">
            <p className="text-xs font-medium text-[#115E59] mb-1">Recetas en casa</p>
            <p className="font-display text-2xl font-bold text-[#1F1135] font-mono-tabular">
              {recipesCount} en 15 min
            </p>
          </div>
          <div className="bg-gradient-to-br from-white to-[#E0F2FE] border border-sky-200 rounded-xl p-5">
            <p className="text-xs font-medium text-[#075985] mb-1">Ahorro medio estimado</p>
            <p className="font-display text-2xl font-bold text-[#1F1135] font-mono-tabular">
              35% – 50%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
