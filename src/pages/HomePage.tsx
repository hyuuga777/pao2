import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { PRODUCTS, REGIONS } from '../data/products';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from '../components/SafeImage';
import type { Language, PageRoute, Product } from '../types';

interface HomePageProps {
  language: Language;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onOpenProduct: (product: Product) => void;
}

export function HomePage({ language, onNavigate, onOpenProduct }: HomePageProps) {
  const t = TRANSLATIONS[language].home;
  const garlicBreads = PRODUCTS.filter((p) => p.category === 'pao');
  const pizza150 = PRODUCTS.find((p) => p.id === 'pizza-150')!;
  const pizza250 = PRODUCTS.find((p) => p.id === 'pizza-250')!;

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[540px] md:min-h-[680px] flex items-end md:items-center bg-brand-dark overflow-hidden">
        <SafeImage
          src={BRAND_ASSETS.heroGarlicBread}
          alt={
            language === 'pt'
              ? 'Pão de alho artesanal Alho Pan assado na brasa com creme dourado'
              : 'Pan de ajo artesanal Alho Pan asado a las brasas con crema dorada'
          }
          fallbackVariant="dark"
          fallbackLabel="Alho Pan"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-brand-dark via-dark-wine/85 to-brand-dark/35 md:bg-gradient-to-r md:from-brand-dark md:via-dark-wine/85 md:to-dark-wine/25"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-6 py-12 md:py-20 w-full grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-7 flex flex-col gap-5 md:gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {t.heroEyebrow}
            </span>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-white text-balance">
              {t.heroTitleStart}
              <span className="block font-script text-script-lg-mobile md:text-script-lg text-champagne-gold font-normal mt-1">
                {t.heroTitleScript}
              </span>
            </h1>

            <p className="font-body text-body-md md:text-body-lg text-warm-cream/90 max-w-prose text-pretty">
              {t.heroDesc}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 md:gap-4 pt-1 md:pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 px-6 md:px-7 py-3.5 md:py-4 rounded bg-metallic-gold text-dark-wine hover:bg-champagne-gold transition-colors duration-150 ease-out shadow-md cursor-pointer"
              >
                <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                  {t.heroPrimaryCta}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('home', 'sobre')}
                className="hidden md:inline-flex items-center justify-center gap-2 px-7 py-4 rounded border border-champagne-gold/50 text-warm-cream hover:bg-dark-wine hover:border-champagne-gold transition-colors duration-150 ease-out cursor-pointer"
              >
                <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                  {t.heroSecondaryCta}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PRESENTATION */}
      <section id="sobre" className="bg-warm-cream py-14 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-center">
          <div className="md:col-span-6 relative">
            <div className="rounded-md md:rounded-lg overflow-hidden shadow-lg md:shadow-xl border border-metallic-gold/30">
              <SafeImage
                src={BRAND_ASSETS.brandStoryTable}
                alt={
                  language === 'pt'
                    ? 'Família reunida à mesa compartilhando pão de alho Alho Pan'
                    : 'Familia reunida en la mesa compartiendo pan de ajo Alho Pan'
                }
                fallbackLabel="Alho Pan"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col gap-3 md:gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
              {t.storyEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-burgundy text-balance">
              {t.storyTitle}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface text-pretty">
              {t.storyP1}
            </p>
            <p className="hidden md:block font-body text-body-md text-light-on-surface-variant text-pretty">
              {t.storyP2}
            </p>
            <div className="hidden md:block pt-2">
              <button
                type="button"
                onClick={() => onNavigate('home', 'presenca')}
                className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-deep-burgundy hover:text-rich-red transition-colors duration-150 cursor-pointer"
              >
                <span>{t.storyCta}</span>
                <ArrowRight className="h-4 w-4 text-light-tertiary" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-dark-wine py-14 md:py-24 border-y border-metallic-gold/25">
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col gap-8 md:gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 md:border-b md:border-metallic-gold/25 md:pb-8">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
                {t.featuredEyebrow}
              </span>
              <h2 className="font-display text-display-md-mobile md:text-display-md text-white text-balance">
                {t.featuredTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="hidden md:inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-metallic-gold text-dark-wine hover:bg-champagne-gold transition-colors duration-150 ease-out self-start md:self-auto cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                {t.featuredCta}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-stretch">
            {garlicBreads.map((product) => (
              <article
                key={product.id}
                className="bg-brand-dark rounded-md overflow-hidden border border-metallic-gold/30 shadow-md md:shadow-lg flex flex-col justify-between h-full group"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-warm-cream to-champagne-gold/35 p-4 md:p-6 flex items-center justify-center">
                  <SafeImage
                    src={product.packagingImage}
                    alt={product.imageAlt[language]}
                    fallbackLabel={product.title[language]}
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-400 ease-out"
                  />
                </div>
                <div className="p-5 md:p-8 flex flex-col gap-3 md:gap-4 flex-1 justify-between">
                  <div className="flex flex-col gap-2">
                    <span className="hidden md:inline font-label text-label-md uppercase tracking-widest text-champagne-gold">
                      {product.eyebrow[language].replace(' (5 unid.)', '')}
                    </span>
                    <h3 className="font-headline text-title-lg md:text-headline-md text-white">
                      {product.title[language]}
                    </h3>
                    <p className="font-body text-body-md text-warm-cream/85 text-pretty">
                      {product.shortDesc[language]}
                    </p>
                  </div>
                  <div className="hidden md:block pt-4 border-t border-metallic-gold/20">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-champagne-gold hover:text-white transition-colors duration-150 cursor-pointer"
                    >
                      <span>{t.learnMore}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* Combined Pizza Doughs Card */}
            <article className="bg-brand-dark rounded-md overflow-hidden border border-metallic-gold/30 shadow-md md:shadow-lg flex flex-col justify-between h-full group">
              <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-warm-cream to-champagne-gold/35 p-3 md:p-4 grid grid-cols-2 gap-2 md:gap-3 items-center">
                <SafeImage
                  src={pizza150.packagingImage}
                  alt={pizza150.imageAlt[language]}
                  fallbackLabel="150g"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-400 ease-out"
                />
                <SafeImage
                  src={pizza250.packagingImage}
                  alt={pizza250.imageAlt[language]}
                  fallbackLabel="250g"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-400 ease-out"
                />
              </div>
              <div className="p-5 md:p-8 flex flex-col gap-3 md:gap-4 flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <span className="hidden md:inline font-label text-label-md uppercase tracking-widest text-champagne-gold">
                    {t.pizzaCardEyebrow}
                  </span>
                  <h3 className="font-headline text-title-lg md:text-headline-md text-white">
                    {t.pizzaCardTitle}
                  </h3>
                  <p className="font-body text-body-md text-warm-cream/85 text-pretty">
                    {t.pizzaCardDesc}
                  </p>
                </div>
                <div className="hidden md:block pt-4 border-t border-metallic-gold/20">
                  <button
                    type="button"
                    onClick={() => onNavigate('products')}
                    className="inline-flex items-center gap-2 font-label text-label-lg uppercase tracking-wider text-champagne-gold hover:text-white transition-colors duration-150 cursor-pointer"
                  >
                    <span>{t.learnMore}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="md:hidden w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-metallic-gold text-dark-wine font-label text-label-lg uppercase tracking-wider cursor-pointer"
          >
            {t.featuredCta}
          </button>
        </div>
      </section>

      {/* RS PRESENCE */}
      <section id="presenca" className="bg-light-surface py-14 md:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-5 md:px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-start">
          <div className="md:col-span-5 flex flex-col gap-3 md:gap-5">
            <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
              {t.presenceEyebrow}
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-burgundy text-balance">
              {t.presenceTitle}
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
              {t.presenceDesc}
            </p>
            <div className="hidden md:flex pt-4 border-t border-light-outline-variant flex-col gap-3">
              <div className="flex items-center gap-3 text-deep-burgundy">
                <MapPin className="h-5 w-5 text-light-tertiary shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md">
                  Av. Manoel Elias, 420 — Porto Alegre/RS
                </span>
              </div>
              <div className="flex items-center gap-3 text-deep-burgundy">
                <Phone className="h-5 w-5 text-light-tertiary shrink-0" aria-hidden="true" />
                <span className="font-body text-body-md tabular-nums">
                  51 3557-5376 · 51 99653-2865
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 items-stretch">
            {REGIONS.map((region) => (
              <article
                key={region.title.pt}
                className="bg-light-surface-container-lowest rounded-md p-4 md:p-6 border border-light-outline-variant shadow-sm flex flex-col gap-2 md:gap-3 h-full"
              >
                <h3 className="font-title text-title-md text-deep-burgundy">
                  {region.title[language]}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {language === 'pt' ? region.cities : region.citiesEs}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EMOTIONAL BRAND SECTION */}
      <section className="relative min-h-[380px] md:min-h-[520px] flex items-center bg-brand-dark overflow-hidden">
        <SafeImage
          src={BRAND_ASSETS.emotionalChurrasco}
          alt={
            language === 'pt'
              ? 'Amigos e família compartilhando momentos especiais ao redor da churrasqueira'
              : 'Amigos y familia compartiendo momentos especiales alrededor de la parrilla'
          }
          fallbackVariant="dark"
          fallbackLabel="Alho Pan"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-dark-wine/75 md:bg-gradient-to-t md:from-brand-dark md:via-dark-wine/75 md:to-brand-dark/50"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 md:px-6 py-16 md:py-24 text-center flex flex-col items-center gap-4 md:gap-6">
          <p className="font-script text-script-lg-mobile md:text-script-lg text-champagne-gold">
            {t.emotionalScript}
          </p>
          <h2 className="font-display text-display-md-mobile md:text-display-md text-white text-balance">
            {t.emotionalTitle}
          </h2>
          <p className="hidden md:block font-body text-body-lg text-warm-cream/90 max-w-2xl text-pretty">
            {t.emotionalDesc}
          </p>
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="hidden md:block bg-warm-cream py-16 md:py-20 border-t border-metallic-gold/30">
        <div className="max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-6">
          <span className="font-label text-label-md uppercase tracking-widest text-light-tertiary">
            {t.finalEyebrow}
          </span>
          <h2 className="font-headline text-headline-lg text-deep-burgundy text-balance">
            {t.finalTitle}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded bg-deep-burgundy text-white hover:bg-rich-red transition-colors duration-150 ease-out shadow-md cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                {t.finalPrimaryCta}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('careers')}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded border border-deep-burgundy text-deep-burgundy hover:bg-deep-burgundy hover:text-white transition-colors duration-150 ease-out cursor-pointer"
            >
              <span className="font-label text-label-lg uppercase tracking-wider whitespace-nowrap">
                {t.finalSecondaryCta}
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
