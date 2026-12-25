import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/assets';
import { TRANSLATIONS } from '../data/translations';
import { SafeImage } from './SafeImage';
import type { Language, PageRoute } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  language: Language;
  onNavigate: (page: PageRoute, hash?: string) => void;
  onLanguageChange: (lang: Language) => void;
}

export function Header({
  currentPage,
  language,
  onNavigate,
  onLanguageChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleLinkClick = (page: PageRoute, hash?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, hash);
  };

  const navItemClass = (active: boolean) =>
    `font-label text-label-lg uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors duration-150 ease-out cursor-pointer ${
      active
        ? 'text-champagne-gold border-b-2 border-metallic-gold pb-1'
        : 'text-warm-cream/90 hover:text-champagne-gold pb-1 border-b-2 border-transparent'
    }`;

  const mobileNavItemClass = (active: boolean) =>
    `font-label text-label-lg uppercase tracking-wider py-2 text-left transition-colors duration-150 ${
      active ? 'text-champagne-gold' : 'text-warm-cream hover:text-champagne-gold'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-brand-dark border-b border-metallic-gold/30">
      {/* Desktop & Mobile Main Bar */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 md:h-20 flex md:grid md:grid-cols-3 items-center justify-between gap-4">
        {/* Desktop Left Navigation */}
        <nav
          aria-label="Navegação principal esquerda"
          className="hidden md:flex items-center gap-8"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={navItemClass(currentPage === 'home')}
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className={navItemClass(currentPage === 'products')}
          >
            {t.products}
          </button>
        </nav>

        {/* Centered Emblem Logo (Desktop) / Left Logo (Mobile) */}
        <div className="flex justify-start md:justify-center">
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            aria-label="Alho Pan — Página Inicial"
            className="flex items-center cursor-pointer"
          >
            <SafeImage
              src={BRAND_ASSETS.logo}
              alt="Logo Alho Pan"
              fallbackVariant="logo"
              className="h-11 md:h-14 w-auto object-contain"
            />
          </button>
        </div>

        {/* Right Zone: Right Nav (Desktop) + Language Switcher + Mobile Menu Toggle */}
        <div className="flex items-center justify-end gap-3 md:gap-8">
          <nav
            aria-label="Navegação principal direita"
            className="hidden md:flex items-center gap-8"
          >
            <button
              type="button"
              onClick={() => handleLinkClick('home', 'sobre')}
              className={navItemClass(false)}
            >
              {t.about}
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick('careers')}
              className={navItemClass(currentPage === 'careers')}
            >
              {t.careers}
            </button>
          </nav>

          {/* Language Switcher */}
          <div
            className="flex items-center gap-1.5 border border-metallic-gold/40 rounded-full px-2.5 md:px-3 py-1 shrink-0"
            role="group"
            aria-label={t.langSelector}
          >
            <button
              type="button"
              onClick={() => onLanguageChange('pt')}
              aria-pressed={language === 'pt'}
              className={`font-label text-label-md transition-colors duration-150 cursor-pointer ${
                language === 'pt'
                  ? 'text-champagne-gold'
                  : 'text-warm-cream/65 hover:text-champagne-gold'
              }`}
            >
              BR
            </button>
            <span className="text-metallic-gold/50 font-label text-label-md" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`font-label text-label-md transition-colors duration-150 cursor-pointer ${
                language === 'es'
                  ? 'text-champagne-gold'
                  : 'text-warm-cream/65 hover:text-champagne-gold'
              }`}
            >
              ES
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-metallic-gold/40 text-champagne-gold hover:bg-dark-wine transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Menu mobile"
          className="md:hidden bg-dark-wine border-t border-metallic-gold/25 px-5 py-4 flex flex-col gap-2"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={mobileNavItemClass(currentPage === 'home')}
          >
            {t.home}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('products')}
            className={mobileNavItemClass(currentPage === 'products')}
          >
            {t.products}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('home', 'sobre')}
            className={mobileNavItemClass(false)}
          >
            {t.about}
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('careers')}
            className={mobileNavItemClass(currentPage === 'careers')}
          >
            {t.careers}
          </button>
        </nav>
      )}
    </header>
  );
}
