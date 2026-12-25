import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductModal } from './components/ProductModal';
import { CareersPage } from './pages/CareersPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import type { Language, PageRoute, Product } from './types';

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('alho-pan-lang');
    if (saved === 'pt' || saved === 'es') return saved;
  } catch {
    // Ignore storage access errors in restricted sandboxes
  }
  return 'pt';
}

function parseHashRoute(): { page: PageRoute; section?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'produtos' || raw === 'products') return { page: 'products' };
  if (raw === 'materiais') return { page: 'products', section: 'materiais' };
  if (raw === 'trabalhe-conosco' || raw === 'careers') return { page: 'careers' };
  if (raw === 'sobre' || raw === 'presenca') return { page: 'home', section: raw };
  return { page: 'home' };
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute().page);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleLanguageChange = useCallback((lang: Language) => {
    setLanguage(lang);
    try {
      window.localStorage.setItem('alho-pan-lang', lang);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'es';
    const pageTitle =
      currentPage === 'products'
        ? language === 'pt'
          ? 'Produtos — Alho Pan — O sabor que reúne a família'
          : 'Productos — Alho Pan — El sabor que reúne a la familia'
        : currentPage === 'careers'
          ? language === 'pt'
            ? 'Trabalhe Conosco — Alho Pan — O sabor que reúne a família'
            : 'Trabaja con Nosotros — Alho Pan — El sabor que reúne a la familia'
          : language === 'pt'
            ? 'Alho Pan — O sabor que reúne a família'
            : 'Alho Pan — El sabor que reúne a la familia';
    document.title = pageTitle;
  }, [language, currentPage]);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 40);
    });
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, section?: string) => {
      setCurrentPage(page);
      const nextHash = section
        ? `#${section}`
        : page === 'products'
          ? '#produtos'
          : page === 'careers'
            ? '#trabalhe-conosco'
            : '#home';

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      scrollToSection(section);
    },
    [scrollToSection]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const { page, section } = parseHashRoute();
      setCurrentPage(page);
      scrollToSection(section);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [scrollToSection]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header
        currentPage={currentPage}
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            language={language}
            onNavigate={handleNavigate}
            onOpenProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            language={language}
            onNavigate={handleNavigate}
            onOpenProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'careers' && <CareersPage language={language} />}
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onLanguageChange={handleLanguageChange}
      />

      <ProductModal
        product={selectedProduct}
        language={language}
        onClose={() => setSelectedProduct(null)}
        onGoToPresence={() => handleNavigate('home', 'presenca')}
      />
    </div>
  );
}
