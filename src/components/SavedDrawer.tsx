import { Check, Copy, Plus, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DEAL_OFFERS, SECRET_MENU_HACKS } from '../data/fastFoodData';
import { ShoppingListItem } from '../types';

interface SavedDrawerProps {
  open: boolean;
  onClose: () => void;
  savedDealIds: string[];
  savedHackIds: string[];
  shoppingList: ShoppingListItem[];
  onRemoveDeal: (id: string) => void;
  onRemoveHack: (id: string) => void;
  onToggleShoppingItem: (id: string) => void;
  onRemoveShoppingItem: (id: string) => void;
  onAddCustomShoppingItem: (name: string) => void;
  onClearCheckedShopping: () => void;
}

export function SavedDrawer({
  open,
  onClose,
  savedDealIds,
  savedHackIds,
  shoppingList,
  onRemoveDeal,
  onRemoveHack,
  onToggleShoppingItem,
  onRemoveShoppingItem,
  onAddCustomShoppingItem,
  onClearCheckedShopping,
}: SavedDrawerProps) {
  const [tab, setTab] = useState<'shopping' | 'offers'>('shopping');
  const [customItem, setCustomItem] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const savedDeals = DEAL_OFFERS.filter((d) => savedDealIds.includes(d.id));
  const savedHacks = SECRET_MENU_HACKS.filter((h) => savedHackIds.includes(h.id));
  const pendingShoppingCount = shoppingList.filter((i) => !i.checked).length;

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Ignore restricted clipboard
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const handleCopyShoppingList = () => {
    const lines = shoppingList
      .filter((i) => !i.checked)
      .map((i) => `- ${i.name}${i.qty ? ` (${i.qty})` : ''}`)
      .join('\n');
    if (lines) {
      handleCopy('shopping-all', lines);
    }
  };

  const handleAddSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customItem.trim();
    if (!trimmed) return;
    onAddCustomShoppingItem(trimmed);
    setCustomItem('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mi Lista guardada"
      className="fixed inset-0 z-50 flex justify-end bg-[#1E0B36]/45"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF5FF] border-l border-purple-200 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-[#FAF5FF] to-[#FDF2F8] border-b border-purple-200 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#1F1135]">
            Mi Lista
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-purple-200 bg-white text-[#4C1D95] hover:bg-purple-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Segmented Switch */}
        <div className="px-6 pt-4 pb-3 bg-white/70 border-b border-purple-200">
          <div className="grid grid-cols-2 gap-1 p-1 bg-purple-100/80 rounded-xl">
            <button
              type="button"
              onClick={() => setTab('shopping')}
              className={`py-2 px-3 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'shopping'
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#C026D3] text-white shadow-sm'
                  : 'text-[#5B4678] hover:text-[#1F1135]'
              }`}
            >
              Compras ({pendingShoppingCount})
            </button>
            <button
              type="button"
              onClick={() => setTab('offers')}
              className={`py-2 px-3 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                tab === 'offers'
                  ? 'bg-gradient-to-r from-[#C026D3] to-[#EC4899] text-white shadow-sm'
                  : 'text-[#5B4678] hover:text-[#1F1135]'
              }`}
            >
              Cupones ({savedDeals.length + savedHacks.length})
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {tab === 'shopping' ? (
            <>
              <form onSubmit={handleAddSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={customItem}
                  onChange={(e) => setCustomItem(e.target.value)}
                  placeholder="Añadir ingrediente extra..."
                  aria-label="Añadir ingrediente extra"
                  className="flex-1 px-3.5 py-2.5 min-h-[42px] text-sm bg-white border border-purple-200 rounded-lg text-[#1F1135] placeholder:text-[#7E6B9B] focus:outline-none focus:border-[#7C3AED]"
                />
                <button
                  type="submit"
                  aria-label="Añadir a la lista"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] text-white shrink-0 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>

              {shoppingList.length === 0 ? (
                <div className="py-10 text-center bg-white border border-purple-200 rounded-xl p-6">
                  <p className="font-display font-semibold text-[#1F1135] mb-1">
                    Tu lista de compras está vacía
                  </p>
                  <p className="text-sm text-[#5B4678]">
                    Pulsa “Faltantes” en cualquier receta de 15 minutos para añadir aquí solo lo que necesitas comprar.
                  </p>
                </div>
              ) : (
                <ul className="space-y-2">
                  {shoppingList.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-white border border-purple-200"
                    >
                      <button
                        type="button"
                        onClick={() => onToggleShoppingItem(item.id)}
                        className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                      >
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                            item.checked
                              ? 'bg-gradient-to-r from-[#0D9488] to-[#0891B2] border-transparent text-white'
                              : 'bg-white border-purple-300'
                          }`}
                        >
                          {item.checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-sm font-medium ${
                              item.checked
                                ? 'line-through text-[#8B76AB]'
                                : 'text-[#1F1135]'
                            }`}
                          >
                            {item.name}
                          </span>
                          {(item.qty || item.sourceRecipe) && (
                            <span className="block text-xs text-[#6B21A8] truncate">
                              {[item.qty, item.sourceRecipe].filter(Boolean).join(' · ')}
                            </span>
                          )}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onRemoveShoppingItem(item.id)}
                        aria-label={`Eliminar ${item.name}`}
                        className="p-2 text-[#8B76AB] hover:text-[#DB2777] shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </>
          ) : (
            <>
              {savedDeals.length === 0 && savedHacks.length === 0 ? (
                <div className="py-10 text-center bg-white border border-purple-200 rounded-xl p-6">
                  <p className="font-display font-semibold text-[#1F1135] mb-1">
                    No has guardado ofertas todavía
                  </p>
                  <p className="text-sm text-[#5B4678]">
                    Guarda tus cupones favoritos o hacks del menú secreto para tenerlos listos al pedir en el local.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {savedDeals.map((deal) => (
                    <div
                      key={deal.id}
                      className="p-4 rounded-xl bg-white border border-purple-200"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5B4678] mb-1">
                        <span className="font-semibold text-[#6D28D9]">{deal.chain}</span>
                        <span>{deal.validDaysText}</span>
                      </div>
                      <p className="font-display font-bold text-[#1F1135] mb-3">
                        {deal.title}
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(deal.id, deal.code)}
                          className="flex-1 flex items-center justify-between px-3 py-2 bg-[#FAF5FF] border border-purple-300 rounded-lg text-sm font-semibold text-[#1F1135] cursor-pointer"
                        >
                          <span className="font-mono-tabular">{deal.code}</span>
                          <span className="text-xs text-[#C026D3]">
                            {copiedId === deal.id ? 'Copiado' : 'Copiar'}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveDeal(deal.id)}
                          aria-label={`Quitar ${deal.title}`}
                          className="p-2.5 bg-white border border-purple-200 rounded-lg text-[#8B76AB] hover:text-[#DB2777] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {savedHacks.map((hack) => (
                    <div
                      key={hack.id}
                      className="p-4 rounded-xl bg-white border border-fuchsia-200"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#5B4678] mb-1">
                        <span className="font-semibold text-[#6D28D9]">{hack.chain}</span>
                        <span>Menú Secreto</span>
                      </div>
                      <p className="font-display font-bold text-[#1F1135] mb-2">
                        {hack.name}
                      </p>
                      <p className="text-xs text-[#5B4678] italic mb-3">
                        “{hack.exactScript}”
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy(hack.id, hack.exactScript)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C026D3] hover:underline cursor-pointer"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedId === hack.id ? 'Frase copiada' : 'Copiar frase para caja'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveHack(hack.id)}
                          aria-label={`Quitar ${hack.name}`}
                          className="p-2 text-[#8B76AB] hover:text-[#DB2777] cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Actions for Shopping List */}
        {tab === 'shopping' && shoppingList.length > 0 && (
          <div className="p-4 border-t border-purple-200 bg-white flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClearCheckedShopping}
              className="text-xs font-semibold text-[#5B4678] hover:text-[#1F1135] underline underline-offset-4 cursor-pointer"
            >
              Limpiar marcados
            </button>
            <button
              type="button"
              onClick={handleCopyShoppingList}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] bg-gradient-to-r from-[#7C3AED] to-[#EC4899] hover:from-[#6D28D9] hover:to-[#DB2777] text-white text-sm font-semibold rounded-lg cursor-pointer"
            >
              {copiedId === 'shopping-all' ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Lista copiada</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copiar pendientes</span>
                </>
              )}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
