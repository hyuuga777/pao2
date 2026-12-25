import { BRAND_ASSETS } from '../data/assets';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from './SafeImage';
import type { Language, PageRoute } from '../types';

interface FooterProps {
  language: Language;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Footer({ language, onNavigate, onLanguageChange }: FooterProps) {
  const t = TRANSLATIONS[language].footer;
  const nav = TRANSLATIONS[language].nav;

  return (
    <footer className="bg-brand-dark text-warm-cream border-t border-metallic-gold/30">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        {/* Brand Column */}
        <div className="md:col-span-4 flex flex-col gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="self-start cursor-pointer"
            aria-label="Alho Pan — Página Inicial"
          >
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Logo Alho Pan"
              fallbackVariant="logo"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </button>
          <p className="font-script text-script-md-mobile md:text-script-md text-champagne-gold">
            {t.tagline}
          </p>
          <p className="hidden md:block font-body text-body-md text-warm-cream/75">
            Av. Manoel Elias, 420 — Porto Alegre/RS
          </p>
        </div>

        {/* Navigation & Contact (2-column grid on mobile, separate cols on desktop) */}
        <div className="grid grid-cols-2 gap-6 md:contents">
          <div className="md:col-span-2 flex flex-col gap-2.5 md:gap-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {t.navigation}
            </h3>
            <ul className="flex flex-col gap-2 md:gap-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
                >
                  {nav.home}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
                >
                  {nav.products}
                </button>
              </li>
              <li className="hidden md:block">
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'sobre')}
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
                >
                  {nav.about}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
                >
                  {nav.careers}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5 md:gap-3">
            <h3 className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
              {t.contact}
            </h3>
            <ul className="flex flex-col gap-2 md:gap-2.5">
              <li>
                <a
                  href="tel:+555135575376"
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors tabular-nums"
                >
                  51 3557-5376
                </a>
              </li>
              <li>
                <a
                  href="tel:+5551996532865"
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors tabular-nums"
                >
                  51 99653-2865
                </a>
              </li>
              <li className="hidden md:block">
                <a
                  href="mailto:contato@alhopan.com"
                  className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors"
                >
                  contato@alhopan.com
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/alhopanbr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-body-md text-champagne-gold hover:text-warm-cream transition-colors"
                >
                  @alhopanbr
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Materials & Language (Desktop) */}
        <div className="hidden md:flex md:col-span-3 flex-col gap-3">
          <h3 className="font-label text-label-md uppercase tracking-widest text-champagne-gold">
            {t.materials}
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
              >
                {t.catalog}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('products', 'materiais')}
                className="font-body text-body-md text-warm-cream/85 hover:text-champagne-gold transition-colors cursor-pointer"
              >
                {t.salesDeck}
              </button>
            </li>
          </ul>
          <div className="pt-3 flex flex-wrap items-center gap-2">
            <span className="font-label text-label-md text-warm-cream/70">{t.language}</span>
            <button
              type="button"
              onClick={() => onLanguageChange('pt')}
              className={`font-label text-label-md transition-colors cursor-pointer ${
                language === 'pt'
                  ? 'text-champagne-gold'
                  : 'text-warm-cream/65 hover:text-champagne-gold'
              }`}
            >
              Português
            </button>
            <span className="text-metallic-gold/50" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              className={`font-label text-label-md transition-colors cursor-pointer ${
                language === 'es'
                  ? 'text-champagne-gold'
                  : 'text-warm-cream/65 hover:text-champagne-gold'
              }`}
            >
              Español
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-metallic-gold/20 py-6">
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-2">
          <p className="md:hidden font-body text-body-md text-warm-cream/70">
            Av. Manoel Elias, 420 — Porto Alegre/RS
          </p>
          <p className="font-body text-body-md text-warm-cream/70">{t.rights}</p>
          <p className="hidden md:block font-label text-label-md text-champagne-gold/80">
            {t.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
