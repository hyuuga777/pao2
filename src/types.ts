export type Language = 'pt' | 'es';

export type PageRoute = 'home' | 'products' | 'careers';

export type ProductId = 'tradicional' | 'bacon' | 'picante' | 'pizza-150' | 'pizza-250';

export type ProductCategory = 'pao' | 'pizza';

export type ProductFilter = 'all' | ProductCategory;

export type PrepIconKey = 'outdoor_grill' | 'grill' | 'oven' | 'airfryer' | 'skillet';

export interface PrepMethod {
  icon: PrepIconKey;
  title: Record<Language, string>;
  text: Record<Language, string>;
}

export interface NutritionRow {
  label: Record<Language, string>;
  per100g: string;
  per40g: string;
  dailyValue: string;
}

export interface Product {
  id: ProductId;
  category: ProductCategory;
  packagingImage: string;
  lifestyleImage: string;
  imageAlt: Record<Language, string>;
  eyebrow: Record<Language, string>;
  title: Record<Language, string>;
  shortDesc: Record<Language, string>;
  fullDesc: Record<Language, string>;
  serving: Record<Language, string>;
  prep: PrepMethod[];
  nutrition: NutritionRow[];
}
