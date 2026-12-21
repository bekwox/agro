/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WelcomeModal } from './components/WelcomeModal';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { storageService } from './services/storageService';
import { PageId } from './types';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AgronomistPage } from './pages/AgronomistPage';
import { SoilIntelligencePage } from './pages/SoilIntelligencePage';
import { CropDoctorPage } from './pages/CropDoctorPage';
import { SmartIrrigationPage } from './pages/SmartIrrigationPage';
import { CropLibraryPage } from './pages/CropLibraryPage';
import { WeatherPage } from './pages/WeatherPage';
import { FarmDashboardPage } from './pages/FarmDashboardPage';
import { KnowledgeHubPage } from './pages/KnowledgeHubPage';
import { AdminPanelPage } from './pages/AdminPanelPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';

function MainApp() {
  const { activeBgColor, isDarkMode } = useTheme();

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    try {
      const hash = window.location.hash.replace('#/', '').replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'agronomist',
        'soil',
        'crop-doctor',
        'irrigation',
        'crops',
        'weather',
        'dashboard',
        'knowledge',
        'contact',
        'privacy',
        'terms',
        'admin',
      ];
      if (validPages.includes(hash)) {
        return hash;
      }
    } catch {
      // ignore
    }
    return 'home';
  });

  const [welcomeOpen, setWelcomeOpen] = useState<boolean>(() => {
    return !storageService.isWelcomeDismissed();
  });

  const [themeModalOpen, setThemeModalOpen] = useState<boolean>(false);

  // Listen to hash changes for deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '') as PageId;
      if (hash) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={navigateTo} onOpenWelcome={() => setWelcomeOpen(true)} />;
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'agronomist':
        return <AgronomistPage onNavigate={navigateTo} />;
      case 'soil':
        return <SoilIntelligencePage />;
      case 'crop-doctor':
        return <CropDoctorPage />;
      case 'irrigation':
        return <SmartIrrigationPage />;
      case 'crops':
        return <CropLibraryPage />;
      case 'weather':
        return <WeatherPage />;
      case 'dashboard':
        return <FarmDashboardPage />;
      case 'knowledge':
        return <KnowledgeHubPage />;
      case 'admin':
        return <AdminPanelPage />;
      case 'contact':
        return <ContactPage onNavigate={navigateTo} />;
      case 'privacy':
        return <PrivacyPolicyPage />;
      case 'terms':
        return <TermsPage />;
      default:
        return <HomePage onNavigate={navigateTo} onOpenWelcome={() => setWelcomeOpen(true)} />;
    }
  };

  return (
    <div
      style={{ backgroundColor: activeBgColor }}
      className={`min-h-screen flex flex-col transition-colors duration-300 ${
        isDarkMode ? 'dark text-zinc-100' : 'text-zinc-900'
      }`}
    >
      {/* Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenWelcome={() => setWelcomeOpen(true)}
        onOpenThemeModal={() => setThemeModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {renderPage()}
      </main>

      {/* Welcome Experience Modal */}
      <WelcomeModal
        isOpen={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        onNavigate={navigateTo}
      />

      {/* Background Color Customization Modal */}
      <ThemeSelectorModal
        isOpen={themeModalOpen}
        onClose={() => setThemeModalOpen(false)}
      />

      {/* Footer */}
      <Footer
        onNavigate={navigateTo}
        onOpenWelcome={() => setWelcomeOpen(true)}
        onOpenThemeModal={() => setThemeModalOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <MainApp />
      </LanguageProvider>
    </ThemeProvider>
  );
}
