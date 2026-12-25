import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Presentation } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from '../components/SafeImage';
import type { Language, PageRoute, Product, ProductFilter } from '../types';

interface ProductsPageProps {
  language: Language;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onOpenProduct: (product: Product) => void;
}

export function ProductsPage({
  language,
  onNavigate,
  onOpenProduct,
}: ProductsPageProps) {
  const [filter, setFilter] = useState<ProductFilter>('all');
  const t = TRANSLATIONS[language].products;

  const garlicBreads = PRODUCTS.filter((p) => p.category === 'pao');
  const pizzaDoughs = PRODUCTS.filter((p) => p.category === 'pizza');

  const showGarlic = filter === 'all' || filter === 'pao';
  const showPizza = filter === 'all' || filter === 'pizza';

  const filterBtnClass = (active: boolean) =>
    `px-4 md:px-5 py-2 md:py-2.5 rounded-full font-label text-label-md md:text-label-lg whitespace-nowrap transition-colors duration-150 cursor-pointer ${
      active
        ? 'bg-deep-burgundy text-white border border-deep-burgundy'
        : 'border border-deep-burgundy text-deep-burgundy hover:bg-deep-burgundy hover:text-white'
    }`;

  return (
    <>
      {/* CATALOG HERO */}
      <section className="bg-dark-wine py-12 md:py-20 border-b border-metallic-gold/30">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 items-end gap-6 md:gap-8">
          <div className="md:col-span-8 flex flex-col gap-3 md:gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {t.heroEyebrow}
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">
              {t.heroTitle}
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-warm-cream/90 max-w-prose text-pretty">
              {t.heroDesc}
            </p>
          </div>
          <div className="hidden md:flex md:col-span-4 justify-end">
            <p className="font-script text-script-md text-champagne-gold text-right">
              {t.heroScript}
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORY FILTER BAR */}
      <section className="bg-warm-cream border-b border-light-outline-variant py-4 md:py-6">
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2 md:gap-3"
            role="tablist"
            aria-label="Categorias de produtos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={filterBtnClass(filter === 'all')}
            >
              {t.filterAll} ({PRODUCTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'pao'}
              onClick={() => setFilter('pao')}
              className={filterBtnClass(filter === 'pao')}
            >
              {t.filterGarlic} ({garlicBreads.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'pizza'}
              onClick={() => setFilter('pizza')}
              className={filterBtnClass(filter === 'pizza')}
            >
              {t.filterPizza} ({pizzaDoughs.length})
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hidden md:inline-flex items-center gap-2 font-label text-label-lg text-deep-burgundy hover:text-rich-red transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backHome}</span>
          </button>
        </div>
      </section>

      {/* PRODUCT SHOWCASE */}
      <section className="bg-light-surface py-10 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-6 md:gap-12">
          {/* Garlic Bread Horizontal Showcase Cards */}
          {showGarlic &&
            garlicBreads.map((product) => (
              <article
                key={product.id}
                className="bg-light-surface-container-lowest rounded-md overflow-hidden border border-light-outline-variant shadow-md grid grid-cols-1 md:grid-cols-12 items-stretch"
              >
                {/* Packaging on desktop, lifestyle photo on mobile (matching Stitch mobile & desktop exports) */}
                <div className="md:hidden w-full aspect-[4/3] overflow-hidden bg-warm-cream/40">
                  <SafeImage
                    src={product.lifestyleImage}
                    alt={product.title[language]}
                    fallbackLabel={product.title[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="hidden md:flex md:col-span-6 bg-gradient-to-br from-warm-cream via-light-surface to-warm-cream/60 p-8 items-center justify-center overflow-hidden">
                  <SafeImage
                    src={product.packagingImage}
                    alt={product.imageAlt[language]}
                    fallbackLabel={product.title[language]}
                    className="w-full max-h-[320px] object-contain"
                  />
                </div>

                <div className="md:col-span-6 p-5 md:p-10 flex flex-col justify-between gap-4 md:gap-6">
                  <div className="flex flex-col gap-2 md:gap-3">
                    <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
                      {product.eyebrow[language]}
                    </span>
                    <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-burgundy">
                      {product.title[language]}
                    </h2>
                    <p className="font-body text-body-md md:text-body-lg text-light-on-surface text-pretty">
                      {product.fullDesc[language]}
                    </p>
                  </div>

                  <div className="pt-4 md:pt-6 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3 md:gap-4">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="inline-flex items-center gap-2 px-4 md:px-5 py-2.5 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors font-label text-label-md md:text-label-lg uppercase tracking-wider cursor-pointer"
                    >
                      <BookOpen className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                      <span>{t.prepNutritionBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('home', 'presenca')}
                      className="inline-flex items-center gap-2 font-label text-label-md md:text-label-lg uppercase tracking-wider text-deep-burgundy hover:text-rich-red transition-colors cursor-pointer"
                    >
                      <span>{t.whereToFind}</span>
                      <ArrowRight className="h-4 w-4 text-light-tertiary" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

          {/* Pizza Doughs 2-Column Grid */}
          {showPizza && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
              {pizzaDoughs.map((product) => (
                <article
                  key={product.id}
                  className="bg-light-surface-container-lowest rounded-md overflow-hidden border border-light-outline-variant shadow-md flex flex-col justify-between h-full"
                >
                  {/* Lifestyle on mobile, Packaging on desktop */}
                  <div className="md:hidden w-full aspect-[4/3] overflow-hidden bg-warm-cream/40">
                    <SafeImage
                      src={product.lifestyleImage}
                      alt={product.title[language]}
                      fallbackLabel={product.title[language]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="hidden md:flex aspect-[4/3] bg-gradient-to-br from-warm-cream via-light-surface to-warm-cream/60 p-6 items-center justify-center overflow-hidden">
                    <SafeImage
                      src={product.packagingImage}
                      alt={product.imageAlt[language]}
                      fallbackLabel={product.title[language]}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-5 md:p-8 flex flex-col gap-4 flex-1 justify-between">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
                        {product.eyebrow[language]}
                      </span>
                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-md text-deep-burgundy">
                        {product.title[language]}
                      </h2>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {product.fullDesc[language]}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-3 md:gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors font-label text-label-md uppercase tracking-wider cursor-pointer"
                      >
                        <BookOpen className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
                        <span>{t.prepNutritionBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('home', 'presenca')}
                        className="inline-flex items-center gap-1.5 font-label text-label-md md:text-label-lg uppercase tracking-wider text-deep-burgundy hover:text-rich-red transition-colors cursor-pointer"
                      >
                        <span>{t.whereToFind}</span>
                        <ArrowRight className="h-4 w-4 text-light-tertiary" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* COMMERCIAL MATERIALS */}
      <section
        id="materiais"
        className="bg-warm-cream py-12 md:py-16 border-t border-metallic-gold/30 scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-8">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
              {t.materialsEyebrow}
            </span>
            <h2 className="font-headline text-headline-md text-deep-burgundy">
              {t.materialsTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {t.materialsDesc}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <a
              href="mailto:contato@alhopan.com?subject=Cat%C3%A1logo%20de%20Produtos%20Alho%20Pan"
              className="inline-flex items-center gap-2 px-5 md:px-6 py-3 md:py-3.5 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors font-label text-label-md md:text-label-lg uppercase tracking-wider"
            >
              <BookOpen className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
              <span>{t.catalogBtn}</span>
            </a>
            <a
              href="mailto:contato@alhopan.com?subject=Apresenta%C3%A7%C3%A3o%20de%20Vendas%20Alho%20Pan"
              className="inline-flex items-center gap-2 px-5 md:px-6 py-3 md:py-3.5 rounded border border-deep-burgundy text-deep-burgundy hover:bg-deep-burgundy hover:text-white transition-colors font-label text-label-md md:text-label-lg uppercase tracking-wider"
            >
              <Presentation className="h-4 w-4" aria-hidden="true" />
              <span>{t.salesDeckBtn}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
