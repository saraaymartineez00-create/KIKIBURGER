/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { DealsAndSecretSection } from './components/DealsAndSecretSection';
import { HeroSection } from './components/HeroSection';
import { HomeRecipesSection } from './components/HomeRecipesSection';
import { Navbar } from './components/Navbar';
import { RecipeCookModal } from './components/RecipeCookModal';
import { SavedDrawer } from './components/SavedDrawer';
import { DEAL_OFFERS, FAST_RECIPES, SECRET_MENU_HACKS } from './data/fastFoodData';
import { FastRecipe, ShoppingListItem } from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [radarTab, setRadarTab] = useState<'deals' | 'secret'>('deals');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeRecipe, setActiveRecipe] = useState<FastRecipe | null>(null);

  const [savedDealIds, setSavedDealIds] = useState<string[]>(() =>
    readStorage<string[]>('br_saved_deals', [])
  );
  const [savedHackIds, setSavedHackIds] = useState<string[]>(() =>
    readStorage<string[]>('br_saved_hacks', [])
  );
  const [pantryKeys, setPantryKeys] = useState<string[]>(() =>
    readStorage<string[]>('br_pantry_keys', [])
  );
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>(() =>
    readStorage<ShoppingListItem[]>('br_shopping_list', [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem('br_saved_deals', JSON.stringify(savedDealIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedDealIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('br_saved_hacks', JSON.stringify(savedHackIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedHackIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem('br_pantry_keys', JSON.stringify(pantryKeys));
    } catch {
      // Ignore storage quota errors
    }
  }, [pantryKeys]);

  useEffect(() => {
    try {
      window.localStorage.setItem('br_shopping_list', JSON.stringify(shoppingList));
    } catch {
      // Ignore storage quota errors
    }
  }, [shoppingList]);

  const toggleSaveDeal = (id: string) => {
    setSavedDealIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleSaveHack = (id: string) => {
    setSavedHackIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePantry = (key: string) => {
    setPantryKeys((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleAddMissingToShoppingList = (recipe: FastRecipe): number => {
    const missing = recipe.ingredients.filter(
      (ing) => !(ing.pantryKey && pantryKeys.includes(ing.pantryKey))
    );

    const existingNames = new Set(
      shoppingList.map((item) => item.name.toLowerCase())
    );
    const additions: ShoppingListItem[] = [];

    missing.forEach((ing, idx) => {
      if (!existingNames.has(ing.name.toLowerCase())) {
        existingNames.add(ing.name.toLowerCase());
        additions.push({
          id: `${recipe.id}-${idx}-${Date.now()}`,
          name: ing.name,
          qty: ing.qty,
          sourceRecipe: recipe.title,
          checked: false,
        });
      }
    });

    if (additions.length > 0) {
      setShoppingList((prev) => [...prev, ...additions]);
    }

    return additions.length;
  };

  const handleAddCustomShoppingItem = (name: string) => {
    setShoppingList((prev) => [
      ...prev,
      {
        id: `custom-${Date.now()}`,
        name,
        qty: '',
        checked: false,
      },
    ]);
  };

  const handleToggleShoppingItem = (id: string) => {
    setShoppingList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleRemoveShoppingItem = (id: string) => {
    setShoppingList((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCheckedShopping = () => {
    setShoppingList((prev) => prev.filter((item) => !item.checked));
  };

  const handleJumpToDeals = () => {
    setRadarTab('deals');
    const el = document.getElementById('radar');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalSavedCount =
    savedDealIds.length +
    savedHackIds.length +
    shoppingList.filter((i) => !i.checked).length;

  return (
    <div className="min-h-screen flex flex-col text-[#1F1135]">
      <Navbar
        savedCount={totalSavedCount}
        onOpenDrawer={() => setDrawerOpen(true)}
        onNavigateRadar={(tab) => setRadarTab(tab)}
      />

      <main className="flex-1">
        <HeroSection
          dealsCount={DEAL_OFFERS.length}
          hacksCount={SECRET_MENU_HACKS.length}
          recipesCount={FAST_RECIPES.length}
          onJumpToDeals={handleJumpToDeals}
        />

        <DealsAndSecretSection
          activeTab={radarTab}
          onTabChange={setRadarTab}
          savedDealIds={savedDealIds}
          savedHackIds={savedHackIds}
          onToggleSaveDeal={toggleSaveDeal}
          onToggleSaveHack={toggleSaveHack}
        />

        <HomeRecipesSection
          pantryKeys={pantryKeys}
          onTogglePantry={togglePantry}
          onClearPantry={() => setPantryKeys([])}
          onSelectRecipe={(recipe) => setActiveRecipe(recipe)}
          onAddMissingToShoppingList={handleAddMissingToShoppingList}
        />
      </main>

      <footer className="border-t border-purple-200 bg-gradient-to-r from-[#FAF5FF] via-[#FDF2F8] to-[#ECFEFF] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5B4678]">
          <p>
            <strong className="text-[#1F1135] font-semibold">Bocado Rápido</strong> · Radar de ofertas, menú secreto y cocina exprés en 15 minutos.
          </p>
          <div className="flex items-center gap-6">
            <a href="#radar" className="hover:text-[#9333EA] transition-colors">
              Cupones y hacks
            </a>
            <a href="#recetas" className="hover:text-[#9333EA] transition-colors">
              Recetas 15m
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="hover:text-[#DB2777] transition-colors cursor-pointer"
            >
              Mi Lista ({totalSavedCount})
            </button>
          </div>
        </div>
      </footer>

      <RecipeCookModal
        recipe={activeRecipe}
        pantryKeys={pantryKeys}
        onClose={() => setActiveRecipe(null)}
        onAddMissingToShoppingList={handleAddMissingToShoppingList}
      />

      <SavedDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        savedDealIds={savedDealIds}
        savedHackIds={savedHackIds}
        shoppingList={shoppingList}
        onRemoveDeal={toggleSaveDeal}
        onRemoveHack={toggleSaveHack}
        onToggleShoppingItem={handleToggleShoppingItem}
        onRemoveShoppingItem={handleRemoveShoppingItem}
        onAddCustomShoppingItem={handleAddCustomShoppingItem}
        onClearCheckedShopping={handleClearCheckedShopping}
      />
    </div>
  );
}
