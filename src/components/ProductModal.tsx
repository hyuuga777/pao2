import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChefHat,
  CookingPot,
  Flame,
  UtensilsCrossed,
  Wind,
  X,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from './SafeImage';
import type { Language, PrepIconKey, Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  language: Language;
  onClose: () => void;
  onGoToPresence: () => void;
}

function PrepIcon({ icon }: { icon: PrepIconKey }) {
  const iconClass = 'h-5 w-5 text-deep-burgundy shrink-0';
  switch (icon) {
    case 'outdoor_grill':
      return <Flame className={iconClass} aria-hidden="true" />;
    case 'grill':
      return <UtensilsCrossed className={iconClass} aria-hidden="true" />;
    case 'oven':
      return <ChefHat className={iconClass} aria-hidden="true" />;
    case 'airfryer':
      return <Wind className={iconClass} aria-hidden="true" />;
    case 'skillet':
      return <CookingPot className={iconClass} aria-hidden="true" />;
  }
}

export function ProductModal({
  product,
  language,
  onClose,
  onGoToPresence,
}: ProductModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [imageMode, setImageMode] = useState<'packaging' | 'served'>('packaging');
  const t = TRANSLATIONS[language].products;

  useEffect(() => {
    setImageMode('packaging');
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeImage =
    imageMode === 'packaging' ? product.packagingImage : product.lifestyleImage;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark/80 backdrop-blur-sm p-3 sm:p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-modal-in relative w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest rounded-md border border-metallic-gold/40 shadow-2xl my-auto">
        {/* Sticky Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-deep-burgundy text-white px-5 md:px-6 py-4 border-b border-metallic-gold/30">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {product.eyebrow[language]}
            </span>
            <h2
              id="modal-product-title"
              className="font-headline text-title-lg md:text-headline-md text-white truncate"
            >
              {product.title[language]}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.modalCloseLabel}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-wine text-champagne-gold hover:bg-rich-red hover:text-white transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Image Switcher & Nutrition Table */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-warm-cream via-light-surface to-champagne-gold/35 overflow-hidden border border-light-outline-variant flex items-center justify-center">
                <SafeImage
                  src={activeImage}
                  alt={product.imageAlt[language]}
                  fallbackLabel={product.title[language]}
                  className={
                    imageMode === 'packaging'
                      ? 'w-full h-full object-contain p-5'
                      : 'w-full h-full object-cover'
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-1 p-1 bg-warm-cream/70 rounded-md border border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={() => setImageMode('packaging')}
                  className={`px-3 py-1.5 rounded font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    imageMode === 'packaging'
                      ? 'bg-deep-burgundy text-white'
                      : 'text-deep-burgundy hover:bg-warm-cream'
                  }`}
                >
                  {t.modalViewPackaging}
                </button>
                <button
                  type="button"
                  onClick={() => setImageMode('served')}
                  className={`px-3 py-1.5 rounded font-label text-label-md whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                    imageMode === 'served'
                      ? 'bg-deep-burgundy text-white'
                      : 'text-deep-burgundy hover:bg-warm-cream'
                  }`}
                >
                  {t.modalViewServed}
                </button>
              </div>
            </div>

            <div className="rounded-md border border-light-outline-variant bg-light-surface overflow-hidden">
              <div className="bg-warm-cream px-4 py-3 border-b border-light-outline-variant">
                <h3 className="font-label text-label-lg uppercase tracking-wider text-deep-burgundy">
                  {t.modalNutrition}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant mt-0.5">
                  {product.serving[language]}
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-light-outline-variant bg-light-surface-container-lowest">
                      <th className="py-2 px-3 font-label text-label-md text-deep-burgundy">
                        {t.modalComponent}
                      </th>
                      <th className="py-2 px-2 font-label text-label-md text-deep-burgundy text-right tabular-nums">
                        100g
                      </th>
                      <th className="py-2 px-2 font-label text-label-md text-deep-burgundy text-right tabular-nums">
                        40g
                      </th>
                      <th className="py-2 px-3 font-label text-label-md text-deep-burgundy text-right tabular-nums">
                        %VD*
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant/60 font-body text-body-md text-light-on-surface">
                    {product.nutrition.map((row) => (
                      <tr key={row.label.pt}>
                        <td className="py-1.5 px-3 text-light-on-surface">
                          {row.label[language]}
                        </td>
                        <td className="py-1.5 px-2 text-right tabular-nums text-light-on-surface-variant">
                          {row.per100g}
                        </td>
                        <td className="py-1.5 px-2 text-right tabular-nums text-light-on-surface-variant">
                          {row.per40g}
                        </td>
                        <td className="py-1.5 px-3 text-right tabular-nums font-label text-deep-burgundy">
                          {row.dailyValue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="px-4 py-2.5 bg-light-surface-container-lowest border-t border-light-outline-variant font-label text-label-md text-light-on-surface-variant">
                {t.modalVdFootnote}
              </p>
            </div>
          </div>

          {/* Right Column: Description & Prep Methods */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
                  {t.modalAbout}
                </span>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {product.fullDesc[language]}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2 border-b border-light-outline-variant pb-2">
                  <CookingPot className="h-5 w-5 text-deep-burgundy" aria-hidden="true" />
                  <h3 className="font-headline text-headline-md text-deep-burgundy">
                    {t.modalHowToPrep}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {product.prep.map((method) => (
                    <div
                      key={method.title.pt}
                      className="rounded-md border border-light-outline-variant bg-warm-cream/45 p-4 flex flex-col gap-2"
                    >
                      <div className="flex items-center gap-2">
                        <PrepIcon icon={method.icon} />
                        <h4 className="font-title text-title-md text-deep-burgundy">
                          {method.title[language]}
                        </h4>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {method.text[language]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToPresence();
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors font-label text-label-lg uppercase tracking-wider cursor-pointer"
              >
                <span>{t.whereToFind}</span>
                <ArrowRight className="h-4 w-4 text-metallic-gold" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 px-5 py-3 rounded border border-deep-burgundy text-deep-burgundy hover:bg-warm-cream transition-colors font-label text-label-lg uppercase tracking-wider cursor-pointer"
              >
                {t.modalClose}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
