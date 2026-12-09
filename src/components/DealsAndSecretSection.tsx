import { Bookmark, Check, Copy, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DEAL_OFFERS, SECRET_MENU_HACKS } from '../data/fastFoodData';
import { FoodCategory } from '../types';

interface DealsAndSecretSectionProps {
  activeTab: 'deals' | 'secret';
  onTabChange: (tab: 'deals' | 'secret') => void;
  savedDealIds: string[];
  savedHackIds: string[];
  onToggleSaveDeal: (id: string) => void;
  onToggleSaveHack: (id: string) => void;
}

const CATEGORIES: FoodCategory[] = ['Todas', 'Hamburguesas', 'Pollo', 'Tacos', 'Pizza'];

const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

export function DealsAndSecretSection({
  activeTab,
  onTabChange,
  savedDealIds,
  savedHackIds,
  onToggleSaveDeal,
  onToggleSaveHack,
}: DealsAndSecretSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyToday, setOnlyToday] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checkedHackSteps, setCheckedHackSteps] = useState<Record<string, boolean>>({});

  const todayIndex = new Date().getDay();
  const todayName = DAY_NAMES[todayIndex];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored if restricted in sandbox
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const toggleHackStep = (hackId: string, stepIdx: number) => {
    const key = `${hackId}-${stepIdx}`;
    setCheckedHackSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredDeals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DEAL_OFFERS.filter((deal) => {
      if (selectedCategory !== 'Todas' && deal.category !== selectedCategory) return false;
      if (onlyToday && !deal.validDays.includes(todayIndex)) return false;
      if (
        q &&
        !deal.chain.toLowerCase().includes(q) &&
        !deal.title.toLowerCase().includes(q) &&
        !deal.code.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, onlyToday, searchQuery, todayIndex]);

  const filteredHacks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SECRET_MENU_HACKS.filter((hack) => {
      if (selectedCategory !== 'Todas' && hack.category !== selectedCategory) return false;
      if (
        q &&
        !hack.chain.toLowerCase().includes(q) &&
        !hack.name.toLowerCase().includes(q) &&
        !hack.baseOrder.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="radar" className="py-14 border-t border-purple-200 bg-white/70 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header + Mode Segmented Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#C026D3] mb-2">
              Radar exterior · Cupones y hacks
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1135] text-balance">
              Pide mejor y paga menos hoy
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Modo de radar"
            className="inline-flex items-center p-1 bg-purple-100/80 border border-purple-200 rounded-xl self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'deals'}
              onClick={() => onTabChange('deals')}
              className={`px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'deals'
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#C026D3] text-white shadow-sm'
                  : 'text-[#5B4678] hover:text-[#1F1135]'
              }`}
            >
              Cupones y 2x1 ({DEAL_OFFERS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'secret'}
              onClick={() => onTabChange('secret')}
              className={`px-4 py-2 min-h-[40px] text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'secret'
                  ? 'bg-gradient-to-r from-[#C026D3] to-[#EC4899] text-white shadow-sm'
                  : 'text-[#5B4678] hover:text-[#1F1135]'
              }`}
            >
              Menú Secreto ({SECRET_MENU_HACKS.length})
            </button>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-8 border-b border-purple-200">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#4C1D95] text-white border-[#4C1D95]'
                      : 'bg-[#FAF5FF] text-[#4C1D95] border-purple-200 hover:border-purple-400 hover:bg-purple-50'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {activeTab === 'deals' && (
              <button
                type="button"
                onClick={() => setOnlyToday((prev) => !prev)}
                aria-pressed={onlyToday}
                className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  onlyToday
                    ? 'bg-gradient-to-r from-[#DB2777] to-[#EC4899] text-white border-[#DB2777]'
                    : 'bg-white text-[#5B4678] border-purple-200 hover:border-pink-300 hover:text-[#9D174D]'
                }`}
              >
                Válidos hoy ({todayName})
              </button>
            )}

            <div className="relative min-w-[240px]">
              <Search
                className="w-4 h-4 text-[#9333EA] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar cadena o plato..."
                aria-label="Buscar cadena o plato"
                className="w-full pl-10 pr-4 py-2 min-h-[40px] text-sm bg-[#FAF5FF] border border-purple-200 rounded-lg text-[#1F1135] placeholder:text-[#7E6B9B] focus:outline-none focus:border-[#7C3AED]"
              />
            </div>
          </div>
        </div>

        {/* Deals View */}
        {activeTab === 'deals' && (
          <>
            {filteredDeals.length === 0 ? (
              <div className="py-12 px-6 text-center bg-gradient-to-br from-[#FAF5FF] to-[#FDF2F8] border border-purple-200 rounded-xl">
                <p className="font-display text-lg font-semibold text-[#1F1135] mb-2">
                  No hay cupones con esos filtros
                </p>
                <p className="text-sm text-[#5B4678] mb-5">
                  Prueba quitando el filtro de día ({todayName}) o cambiando la categoría seleccionada.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todas');
                    setOnlyToday(false);
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#DB2777] rounded-lg cursor-pointer"
                >
                  Restablecer filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDeals.map((deal) => {
                  const isSaved = savedDealIds.includes(deal.id);
                  const isCopied = copiedId === deal.id;
                  const validToday = deal.validDays.includes(todayIndex);

                  return (
                    <article
                      key={deal.id}
                      className="flex flex-col justify-between bg-gradient-to-br from-white via-[#FAF5FF] to-[#FDF2F8] border border-purple-200 rounded-xl p-6 transition-transform duration-200 hover:-translate-y-0.5 hover:border-fuchsia-300"
                    >
                      <div>
                        {/* Quiet unboxed metadata line */}
                        <div className="flex items-center flex-wrap gap-1.5 text-xs font-medium text-[#5B4678] mb-2">
                          <span className="text-[#4C1D95] font-semibold">{deal.chain}</span>
                          <span aria-hidden="true">·</span>
                          <span>{deal.validDaysText}</span>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#C026D3] font-semibold">
                            {validToday ? 'Activo hoy' : deal.discountLabel}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#1F1135] leading-snug mb-2">
                          {deal.title}
                        </h3>

                        <p className="text-sm text-[#5B4678] leading-relaxed mb-4">
                          {deal.subtitle}
                        </p>

                        <div className="flex items-baseline gap-2.5 mb-4">
                          <span className="font-mono-tabular text-xl font-bold text-[#6D28D9]">
                            {deal.priceNow}
                          </span>
                          <span className="font-mono-tabular text-sm text-[#8B76AB] line-through">
                            {deal.priceBefore}
                          </span>
                          <span className="text-xs text-[#0D9488] font-medium ml-auto">
                            {deal.channel}
                          </span>
                        </div>

                        <p className="text-xs text-[#5B4678] leading-relaxed pt-3 border-t border-purple-200/80 mb-5">
                          {deal.howToRedeem}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(deal.id, deal.code)}
                          className="flex-1 inline-flex items-center justify-between gap-2 px-3.5 py-2.5 min-h-[42px] bg-white border border-purple-300 hover:border-[#7C3AED] rounded-lg text-sm font-semibold text-[#1F1135] transition-colors cursor-pointer"
                        >
                          <span className="font-mono-tabular tracking-tight truncate">
                            {deal.code}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-[#C026D3] shrink-0">
                            {isCopied ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Copiado
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copiar
                              </>
                            )}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleSaveDeal(deal.id)}
                          aria-label={isSaved ? `Quitar ${deal.title} de Mi Lista` : `Guardar ${deal.title} en Mi Lista`}
                          aria-pressed={isSaved}
                          className={`inline-flex items-center justify-center px-3.5 py-2.5 min-h-[42px] rounded-lg border text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            isSaved
                              ? 'bg-gradient-to-r from-[#7C3AED] to-[#DB2777] text-white border-transparent'
                              : 'bg-white text-[#4C1D95] border-purple-300 hover:border-[#7C3AED]'
                          }`}
                        >
                          <Bookmark className="w-4 h-4 mr-1.5" aria-hidden="true" />
                          <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* Secret Menu View */}
        {activeTab === 'secret' && (
          <>
            {filteredHacks.length === 0 ? (
              <div className="py-12 px-6 text-center bg-gradient-to-br from-[#F0FDFA] to-[#FAF5FF] border border-purple-200 rounded-xl">
                <p className="font-display text-lg font-semibold text-[#1F1135] mb-2">
                  No encontramos hacks para esa búsqueda
                </p>
                <p className="text-sm text-[#5B4678] mb-5">
                  Limpia la búsqueda o selecciona otra categoría para ver todas las combinaciones.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Todas');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#DB2777] rounded-lg cursor-pointer"
                >
                  Ver todos los hacks
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredHacks.map((hack) => {
                  const isSaved = savedHackIds.includes(hack.id);
                  const isCopied = copiedId === hack.id;

                  return (
                    <article
                      key={hack.id}
                      className="flex flex-col justify-between bg-gradient-to-br from-white via-[#FAF5FF] to-[#ECFEFF] border border-fuchsia-200 rounded-xl p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#5B4678] mb-2">
                          <span>
                            <strong className="text-[#4C1D95]">{hack.chain}</strong> · {hack.category}
                          </span>
                          <span className="font-mono-tabular font-semibold text-[#0F766E]">
                            Aprox. {hack.estimatedPrice}
                          </span>
                        </div>

                        <h3 className="font-display text-xl font-bold text-[#1F1135] mb-1.5">
                          {hack.name}
                        </h3>
                        <p className="text-sm text-[#5B4678] mb-5">
                          Base: {hack.baseOrder}
                        </p>

                        {/* Interactive checklist for ordering */}
                        <div className="mb-5">
                          <p className="text-xs font-semibold text-[#4C1D95] mb-2.5">
                            Checklist de personalización al pedir
                          </p>
                          <ul className="space-y-2">
                            {hack.modifications.map((mod, idx) => {
                              const checked = Boolean(checkedHackSteps[`${hack.id}-${idx}`]);
                              return (
                                <li key={idx}>
                                  <button
                                    type="button"
                                    onClick={() => toggleHackStep(hack.id, idx)}
                                    className="w-full text-left flex items-start gap-3 p-2.5 rounded-lg bg-white/90 border border-purple-200 hover:border-fuchsia-300 transition-colors cursor-pointer"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                                        checked
                                          ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] border-transparent text-white'
                                          : 'border-purple-300 bg-white'
                                      }`}
                                    >
                                      {checked && <Check className="w-3 h-3" />}
                                    </span>
                                    <span
                                      className={`text-sm leading-snug ${
                                        checked ? 'line-through text-[#8B76AB]' : 'text-[#1F1135]'
                                      }`}
                                    >
                                      {mod}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>

                        {/* Exact script to read/paste */}
                        <div className="bg-white/95 border border-purple-200 rounded-lg p-4 mb-4">
                          <div className="flex items-center justify-between gap-3 mb-1.5">
                            <span className="text-xs font-semibold text-[#4C1D95]">
                              Qué decir en caja o poner en notas
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCopy(hack.id, hack.exactScript)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#C026D3] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  Copiado
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" />
                                  Copiar frase
                                </>
                              )}
                            </button>
                          </div>
                          <p className="text-sm text-[#1F1135] italic leading-relaxed">
                            “{hack.exactScript}”
                          </p>
                        </div>

                        <p className="text-xs text-[#5B4678] leading-relaxed mb-5">
                          <strong className="text-[#4C1D95]">Consejo:</strong> {hack.proTip}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-purple-200 flex items-center justify-between">
                        <span className="text-xs text-[#5B4678]">
                          Guárdalo para tenerlo a mano en el local
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSaveHack(hack.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg border text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                            isSaved
                              ? 'bg-gradient-to-r from-[#7C3AED] to-[#DB2777] text-white border-transparent'
                              : 'bg-white text-[#4C1D95] border-purple-300 hover:border-[#7C3AED]'
                          }`}
                        >
                          <Bookmark className="w-4 h-4" aria-hidden="true" />
                          <span>{isSaved ? 'Guardado' : 'Guardar hack'}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
