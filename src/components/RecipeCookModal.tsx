import { Check, Pause, Play, RotateCcw, ShoppingBasket, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { FastRecipe } from '../types';

interface RecipeCookModalProps {
  recipe: FastRecipe | null;
  pantryKeys: string[];
  onClose: () => void;
  onAddMissingToShoppingList: (recipe: FastRecipe) => number;
}

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {
    // Ignore audio context block if browser disallows autoplay
  }
}

function formatClock(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function RecipeCookModal({
  recipe,
  pantryKeys,
  onClose,
  onAddMissingToShoppingList,
}: RecipeCookModalProps) {
  const [timers, setTimers] = useState<Record<string, number>>({});
  const [runningStepId, setRunningStepId] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!recipe) return;
    const initial: Record<string, number> = {};
    recipe.steps.forEach((s) => {
      if (s.durationSeconds) initial[s.id] = s.durationSeconds;
    });
    setTimers(initial);
    setRunningStepId(null);
    setCompletedSteps({});
    setAddedFeedback(null);
  }, [recipe]);

  useEffect(() => {
    if (!recipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, onClose]);

  useEffect(() => {
    if (!runningStepId) return;
    const interval = window.setInterval(() => {
      setTimers((prev) => {
        const current = prev[runningStepId] ?? 0;
        if (current <= 1) {
          setRunningStepId(null);
          setCompletedSteps((c) => ({ ...c, [runningStepId]: true }));
          playGentleChime();
          return { ...prev, [runningStepId]: 0 };
        }
        return { ...prev, [runningStepId]: current - 1 };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [runningStepId]);

  if (!recipe) return null;

  const handleAddIngredients = () => {
    const count = onAddMissingToShoppingList(recipe);
    setAddedFeedback(
      count > 0
        ? `Se añadieron ${count} ingredientes a Mi Lista`
        : 'Todos los ingredientes faltantes ya están en Mi Lista'
    );
    window.setTimeout(() => setAddedFeedback(null), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="recipe-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E0B36]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF5FF] border border-purple-200 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 bg-gradient-to-r from-[#FAF5FF] via-white to-[#FDF2F8] border-b border-purple-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#9333EA]">
              {recipe.inspiredBy} · <span className="font-mono-tabular">{recipe.prepMinutes} min</span> · {recipe.servings} raciones
            </p>
            <h2
              id="recipe-modal-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#1F1135] truncate"
            >
              {recipe.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar receta"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-purple-200 bg-white text-[#4C1D95] hover:bg-purple-50 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Ingredients Block */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h3 className="font-display text-lg font-bold text-[#1F1135]">
                Ingredientes ({recipe.ingredients.length})
              </h3>
              <button
                type="button"
                onClick={handleAddIngredients}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-sm font-semibold text-white bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] rounded-lg transition-all self-start cursor-pointer"
              >
                <ShoppingBasket className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Añadir faltantes a Mi Lista</span>
              </button>
            </div>

            {addedFeedback && (
              <p className="text-xs font-semibold text-[#C026D3] mb-3">
                {addedFeedback}
              </p>
            )}

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {recipe.ingredients.map((ing, idx) => {
                const inPantry = ing.pantryKey && pantryKeys.includes(ing.pantryKey);
                return (
                  <li
                    key={idx}
                    className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg border text-sm ${
                      inPantry
                        ? 'bg-teal-50/70 border-teal-200 text-[#0F766E]'
                        : 'bg-white border-purple-200 text-[#1F1135]'
                    }`}
                  >
                    <span className={inPantry ? 'line-through' : 'font-medium'}>
                      {ing.name}
                    </span>
                    <span className="font-mono-tabular text-xs text-[#6B21A8] shrink-0">
                      {inPantry ? 'En casa' : ing.qty}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Step-by-Step Interactive Timers */}
          <div>
            <div className="mb-4">
              <h3 className="font-display text-lg font-bold text-[#1F1135]">
                Pasos con temporizador integrado
              </h3>
              <p className="text-sm text-[#5B4678]">
                Pulsa iniciar en cada paso para controlar el punto exacto de cocción.
              </p>
            </div>

            <div className="space-y-3">
              {recipe.steps.map((step, idx) => {
                const remaining = timers[step.id] ?? step.durationSeconds ?? 0;
                const isRunning = runningStepId === step.id;
                const isDone = Boolean(completedSteps[step.id]);

                return (
                  <div
                    key={step.id}
                    className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                      isRunning
                        ? 'bg-white border-[#C026D3] shadow-sm shadow-fuchsia-200'
                        : isDone
                          ? 'bg-teal-50/50 border-teal-200'
                          : 'bg-white/90 border-purple-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setCompletedSteps((prev) => ({
                              ...prev,
                              [step.id]: !prev[step.id],
                            }))
                          }
                          aria-label={`Marcar paso ${idx + 1} como completado`}
                          className={`mt-0.5 w-6 h-6 rounded-md border flex items-center justify-center shrink-0 cursor-pointer ${
                            isDone
                              ? 'bg-gradient-to-r from-[#0D9488] to-[#0891B2] border-transparent text-white'
                              : 'bg-white border-purple-300 text-transparent hover:border-[#7C3AED]'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <div>
                          <h4
                            className={`font-display font-bold text-base mb-1 ${
                              isDone ? 'line-through text-[#8B76AB]' : 'text-[#1F1135]'
                            }`}
                          >
                            0{idx + 1}. {step.title}
                          </h4>
                          <p
                            className={`text-sm leading-relaxed ${
                              isDone ? 'text-[#8B76AB]' : 'text-[#5B4678]'
                            }`}
                          >
                            {step.instruction}
                          </p>
                        </div>
                      </div>

                      {step.durationSeconds !== undefined && (
                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          <span
                            className={`font-mono-tabular text-base font-bold px-3 py-1.5 rounded-lg border ${
                              isRunning
                                ? 'bg-gradient-to-r from-[#C026D3] to-[#EC4899] text-white border-transparent'
                                : 'bg-[#FAF5FF] text-[#4C1D95] border-purple-200'
                            }`}
                          >
                            {formatClock(remaining)}
                          </span>

                          <button
                            type="button"
                            onClick={() =>
                              setRunningStepId((prev) =>
                                prev === step.id ? null : step.id
                              )
                            }
                            aria-label={isRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
                            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-purple-300 bg-white hover:border-[#7C3AED] text-[#4C1D95] cursor-pointer"
                          >
                            {isRunning ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4" />
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              if (runningStepId === step.id) setRunningStepId(null);
                              setCompletedSteps((prev) => ({ ...prev, [step.id]: false }));
                              setTimers((prev) => ({
                                ...prev,
                                [step.id]: step.durationSeconds ?? 0,
                              }));
                            }}
                            aria-label="Reiniciar temporizador"
                            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-purple-200 bg-white hover:border-purple-400 text-[#5B4678] cursor-pointer"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
