import { Check, Clock, Flame, Plus, ShoppingBasket } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FAST_RECIPES, PANTRY_ITEMS } from '../data/fastFoodData';
import { FastRecipe } from '../types';

interface HomeRecipesSectionProps {
  pantryKeys: string[];
  onTogglePantry: (key: string) => void;
  onClearPantry: () => void;
  onSelectRecipe: (recipe: FastRecipe) => void;
  onAddMissingToShoppingList: (recipe: FastRecipe) => number;
}

type RecipeFilter = 'Todas' | '12min' | 'Hamburguesas' | 'Pollo' | 'Tacos' | 'Salsas y Papas';

const FILTERS: { id: RecipeFilter; label: string }[] = [
  { id: 'Todas', label: 'Todas (≤ 15 min)' },
  { id: '12min', label: 'Ultra rápidas (≤ 12 min)' },
  { id: 'Hamburguesas', label: 'Hamburguesas' },
  { id: 'Pollo', label: 'Pollo' },
  { id: 'Tacos', label: 'Tacos' },
  { id: 'Salsas y Papas', label: 'Salsas y Papas' },
];

export function HomeRecipesSection({
  pantryKeys,
  onTogglePantry,
  onClearPantry,
  onSelectRecipe,
  onAddMissingToShoppingList,
}: HomeRecipesSectionProps) {
  const [filter, setFilter] = useState<RecipeFilter>('Todas');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [justAddedCount, setJustAddedCount] = useState<number>(0);

  const countMatches = (recipe: FastRecipe) => {
    const pantryTrackable = recipe.ingredients.filter((ing) => ing.pantryKey);
    if (pantryTrackable.length === 0) return { matched: 0, total: recipe.ingredients.length };
    const matched = recipe.ingredients.filter(
      (ing) => ing.pantryKey && pantryKeys.includes(ing.pantryKey)
    ).length;
    return { matched, total: recipe.ingredients.length };
  };

  const visibleRecipes = useMemo(() => {
    const base = FAST_RECIPES.filter((r) => {
      if (filter === 'Todas') return true;
      if (filter === '12min') return r.prepMinutes <= 12;
      return r.category === filter;
    });

    if (pantryKeys.length === 0) return base;

    return [...base].sort((a, b) => {
      const ma = countMatches(a).matched;
      const mb = countMatches(b).matched;
      return mb - ma;
    });
  }, [filter, pantryKeys]);

  const handleAddMissing = (recipe: FastRecipe) => {
    const added = onAddMissingToShoppingList(recipe);
    setJustAddedId(recipe.id);
    setJustAddedCount(added);
    window.setTimeout(() => {
      setJustAddedId((prev) => (prev === recipe.id ? null : prev));
    }, 2000);
  };

  return (
    <section id="recetas" className="py-14 border-t border-purple-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-8">
          <p className="text-sm font-semibold text-[#0D9488] mb-2">
            En casa en 15 minutos
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#1F1135] text-balance mb-3">
            Sabor de comida rápida hecho en tu cocina
          </h2>
          <p className="text-base text-[#5B4678] leading-relaxed">
            Recetas pensadas para salir crujientes y calientes en un cuarto de hora. Cada paso incluye temporizador integrado y calcula lo que te falta por comprar.
          </p>
        </div>

        {/* Pantry Express Matcher (#despensa) */}
        <div
          id="despensa"
          className="bg-gradient-to-br from-white via-[#FAF5FF] to-[#ECFEFF] border border-purple-200 rounded-xl p-5 sm:p-6 mb-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#1F1135]">
                Despensa Express: ¿qué tienes ya en casa?
              </h3>
              <p className="text-sm text-[#5B4678]">
                Marca tus ingredientes disponibles para ordenar primero las recetas que ya puedes hacer.
              </p>
            </div>
            {pantryKeys.length > 0 && (
              <button
                type="button"
                onClick={onClearPantry}
                className="text-xs font-semibold text-[#9333EA] hover:text-[#6B21A8] underline underline-offset-4 self-start sm:self-center cursor-pointer whitespace-nowrap shrink-0"
              >
                Limpiar selección ({pantryKeys.length})
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {PANTRY_ITEMS.map((item) => {
              const selected = pantryKeys.includes(item.key);
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onTogglePantry(item.key)}
                  aria-pressed={selected}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-gradient-to-r from-[#0D9488] to-[#0891B2] text-white border-transparent shadow-sm'
                      : 'bg-white text-[#4C1D95] border-purple-200 hover:border-teal-400'
                  }`}
                >
                  {selected ? (
                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 text-[#9333EA] shrink-0" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category & Time Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-lg border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white border-transparent shadow-sm'
                    : 'bg-white/90 text-[#4C1D95] border-purple-200 hover:border-purple-400'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Uniform Recipe Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRecipes.map((recipe) => {
            const { matched, total } = countMatches(recipe);
            const isImgFailed = Boolean(failedImages[recipe.id]);
            const wasJustAdded = justAddedId === recipe.id;

            return (
              <article
                key={recipe.id}
                className="flex flex-col justify-between bg-white/90 border border-purple-200 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-fuchsia-300 shadow-sm shadow-purple-100/60"
              >
                <div>
                  {/* 4:3 Image Container */}
                  <div className="relative aspect-[4/3] w-full bg-purple-100 overflow-hidden border-b border-purple-200">
                    {!isImgFailed ? (
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [recipe.id]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-purple-100 via-pink-100 to-cyan-100 text-[#1F1135] p-4">
                        <Flame className="w-8 h-8 text-[#C026D3]" />
                        <span className="text-sm font-semibold text-center">
                          {recipe.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-6 pb-4">
                    {/* Clean unboxed metadata line */}
                    <div className="flex items-center flex-wrap gap-1.5 text-xs font-medium text-[#5B4678] mb-2">
                      <span className="text-[#6D28D9] font-semibold">{recipe.inspiredBy}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular text-[#0D9488] font-semibold">{recipe.prepMinutes} min</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{recipe.costPerServing}/rac.</span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-[#1F1135] leading-snug mb-2">
                      {recipe.title}
                    </h3>

                    <p className="text-sm text-[#5B4678] leading-relaxed mb-4">
                      {recipe.summary}
                    </p>

                    {pantryKeys.length > 0 && (
                      <p className="text-xs font-semibold text-[#C026D3] font-mono-tabular">
                        Tienes {matched} de {total} ingredientes clave
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-purple-100 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectRecipe(recipe)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#C026D3] hover:from-[#6D28D9] hover:to-[#A21CAF] rounded-lg transition-all whitespace-nowrap cursor-pointer"
                  >
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Cocinar ahora</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddMissing(recipe)}
                    title="Añadir ingredientes faltantes a Mi Lista de compras"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] text-sm font-semibold text-[#4C1D95] bg-[#FAF5FF] hover:bg-purple-100 border border-purple-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {wasJustAdded ? (
                      <>
                        <Check className="w-4 h-4 text-[#0D9488]" aria-hidden="true" />
                        <span>
                          {justAddedCount > 0 ? `+${justAddedCount} en lista` : 'Ya en lista'}
                        </span>
                      </>
                    ) : (
                      <>
                        <ShoppingBasket className="w-4 h-4 text-[#9333EA]" aria-hidden="true" />
                        <span>Faltantes</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
