export type FoodCategory = 'Todas' | 'Hamburguesas' | 'Pollo' | 'Tacos' | 'Pizza';

export interface DealOffer {
  id: string;
  chain: string;
  category: Exclude<FoodCategory, 'Todas'>;
  title: string;
  subtitle: string;
  code: string;
  discountLabel: string;
  validDays: number[]; // 0 = Domingo ... 6 = Sábado
  validDaysText: string;
  channel: string;
  howToRedeem: string;
  priceNow: string;
  priceBefore: string;
}

export interface SecretMenuHack {
  id: string;
  chain: string;
  category: Exclude<FoodCategory, 'Todas'>;
  name: string;
  baseOrder: string;
  estimatedPrice: string;
  modifications: string[];
  exactScript: string;
  proTip: string;
}

export interface PantryItem {
  key: string;
  label: string;
}

export interface RecipeIngredient {
  name: string;
  qty: string;
  pantryKey?: string;
}

export interface RecipeStep {
  id: string;
  title: string;
  instruction: string;
  durationSeconds?: number;
}

export interface FastRecipe {
  id: string;
  title: string;
  inspiredBy: string;
  category: 'Hamburguesas' | 'Pollo' | 'Tacos' | 'Salsas y Papas';
  prepMinutes: number;
  servings: number;
  costPerServing: string;
  image: string;
  summary: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
}

export interface ShoppingListItem {
  id: string;
  name: string;
  qty: string;
  sourceRecipe?: string;
  checked: boolean;
}
