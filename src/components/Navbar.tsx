import React, { useState } from 'react';
import {
  Sprout,
  Sparkles,
  Globe,
  Menu,
  X,
  Compass,
  TestTube,
  Activity,
  Droplets,
  BookOpen,
  CloudSun,
  LayoutDashboard,
  Shield,
  HelpCircle,
  ChevronDown,
  Info,
  Palette,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenWelcome: () => void;
  onOpenThemeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenWelcome,
  onOpenThemeModal,
}) => {
  const { t, language, setLanguage, languagesList } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);

  const navItems: Array<{ id: PageId; label: string; icon: React.ReactNode }> = [
    { id: 'home', label: t.nav.home, icon: <Compass className="w-4 h-4" /> },
    { id: 'about', label: t.nav.about, icon: <Info className="w-4 h-4" /> },
    { id: 'agronomist', label: t.nav.agronomist, icon: <Sparkles className="w-4 h-4" /> },
    { id: 'soil', label: t.nav.soil, icon: <TestTube className="w-4 h-4" /> },
    { id: 'crop-doctor', label: t.nav.cropDoctor, icon: <Activity className="w-4 h-4" /> },
    { id: 'irrigation', label: t.nav.irrigation, icon: <Droplets className="w-4 h-4" /> },
    { id: 'crops', label: t.nav.crops, icon: <Sprout className="w-4 h-4" /> },
    { id: 'weather', label: t.nav.weather, icon: <CloudSun className="w-4 h-4" /> },
    { id: 'dashboard', label: t.nav.dashboard, icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'knowledge', label: t.nav.knowledge, icon: <BookOpen className="w-4 h-4" /> },
  ];

  const secondaryItems: Array<{ id: PageId; label: string; icon: React.ReactNode }> = [
    { id: 'contact', label: t.nav.contact, icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'admin', label: t.nav.admin, icon: <Shield className="w-4 h-4" /> },
    { id: 'privacy', label: t.nav.privacy, icon: <Shield className="w-4 h-4" /> },
    { id: 'terms', label: t.nav.terms, icon: <BookOpen className="w-4 h-4" /> },
  ];

  const currentLangObj = languagesList.find((l) => l.code === language) || languagesList[0];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 dark:bg-emerald-950/90 backdrop-blur-md border-b border-emerald-100 dark:border-emerald-900/60 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-800 to-green-600 flex items-center justify-center text-white shadow-md shadow-emerald-700/20 group-hover:scale-105 transition-transform">
              <Sprout className="w-6 h-6 animate-sway" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-emerald-950 dark:text-white">
                  AgroYordam
                </span>
                <span className="text-xs px-1.5 py-0.5 rounded-md bg-emerald-600 text-white font-bold uppercase tracking-wider">
                  AI
                </span>
              </div>
              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 block -mt-0.5">
                Smart Agriculture
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-100/80 dark:bg-emerald-800/50 text-emerald-900 dark:text-emerald-100 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:bg-emerald-50/60 dark:hover:bg-zinc-800/40'
                  }`}
                >
                  <span className={active ? 'text-emerald-700 dark:text-emerald-300' : 'text-zinc-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}

            {/* More dropdown */}
            <div className="relative">
              <button
                onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
                className="flex items-center gap-1 px-2.5 py-2 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-emerald-50/60 dark:hover:bg-zinc-800/40 transition-colors cursor-pointer"
              >
                <span>More</span>
                <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-emerald-100 dark:border-emerald-900/60 py-2 z-50">
                  {secondaryItems.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => handleNavClick(sec.id)}
                      className={`w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs font-medium cursor-pointer ${
                        currentPage === sec.id
                          ? 'bg-emerald-50 text-emerald-800 font-semibold'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-emerald-50/50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <span className="text-emerald-600">{sec.icon}</span>
                      <span>{sec.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center gap-2">
            {/* Background Color Customizer button */}
            <button
              onClick={onOpenThemeModal}
              title={language === 'uz' ? 'Orqa fon rangini o‘zgartirish' : 'Change Background Color'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 hover:bg-emerald-100 dark:hover:bg-emerald-800/50 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden md:inline">
                {language === 'uz' ? 'Fon rangi' : 'Background'}
              </span>
            </button>

            {/* Replay Welcome Intro button */}
            <button
              onClick={onOpenWelcome}
              title="Open Welcome Introduction"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/30 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/50 text-xs font-medium transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Intro</span>
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:border-emerald-500 shadow-2xs transition-colors cursor-pointer"
              >
                <span className="text-base">{currentLangObj.flag}</span>
                <span className="hidden md:inline">{currentLangObj.nativeName}</span>
                <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 py-1.5 z-50">
                  <div className="px-3 py-1 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                    Select Language (8)
                  </div>
                  {languagesList.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left flex items-center justify-between px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                        language === lang.code
                          ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 font-bold'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.nativeName}</span>
                      </div>
                      <span className="text-[10px] text-zinc-400 uppercase">{lang.code}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-emerald-50 dark:hover:bg-zinc-800 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-emerald-100 dark:border-emerald-900/60 bg-white/95 dark:bg-emerald-950/95 backdrop-blur-md px-4 pt-3 pb-6 space-y-1 shadow-lg max-h-[85vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-1.5 mb-3">
            <button
              onClick={() => {
                onOpenThemeModal();
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200 text-xs font-semibold cursor-pointer"
            >
              <Palette className="w-4 h-4 text-emerald-600" />
              <span>{language === 'uz' ? 'Fon rangi' : 'Theme'}</span>
            </button>
            <button
              onClick={onOpenWelcome}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Welcome</span>
            </button>
            <button
              onClick={() => handleNavClick('dashboard')}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </button>
          </div>

          <div className="text-[10px] font-bold text-zinc-400 uppercase px-2 pt-2">
            Main Features
          </div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === item.id
                  ? 'bg-emerald-100/90 dark:bg-emerald-800/60 text-emerald-900 dark:text-emerald-100 font-bold'
                  : 'text-zinc-700 dark:text-zinc-200 hover:bg-emerald-50 dark:hover:bg-zinc-800'
              }`}
            >
              <span className="text-emerald-600">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}

          <div className="text-[10px] font-bold text-zinc-400 uppercase px-2 pt-3">
            More Pages
          </div>
          {secondaryItems.map((sec) => (
            <button
              key={sec.id}
              onClick={() => handleNavClick(sec.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                currentPage === sec.id
                  ? 'bg-emerald-50 text-emerald-800 font-bold'
                  : 'text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50'
              }`}
            >
              <span className="text-emerald-600">{sec.icon}</span>
              <span>{sec.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
