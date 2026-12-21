import React from 'react';
import { Sprout, Heart, Globe, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenWelcome: () => void;
  onOpenThemeModal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWelcome, onOpenThemeModal }) => {
  const { t, language, setLanguage, languagesList } = useLanguage();

  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900 mt-20 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-emerald-900/60">
          {/* Column 1: Mandatory Brand, Founder & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-500 flex items-center justify-center text-white shadow-md">
                <Sprout className="w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                AgroYordam <span className="text-emerald-400">AI</span>
              </span>
            </div>

            {/* Exact Required Footer text */}
            <div className="p-4 rounded-xl bg-emerald-900/50 border border-emerald-800/80 space-y-1.5 text-sm">
              <p className="font-bold text-white text-base">AgroYordam AI</p>
              <p className="font-semibold text-emerald-300">
                Founder: Eraliyev Muhammadjon
              </p>
              <p className="text-emerald-200 font-medium">
                Smart Agriculture. Better Soil. Higher Yields.
              </p>
            </div>

            <p className="text-xs text-emerald-300/80 italic">
              "Aqlli qishloq xo‘jaligi. Sog‘lom tuproq. Yuqori hosildorlik."
            </p>
          </div>

          {/* Column 2: Core Platform Modules */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-200/80">
              <li>
                <button
                  onClick={() => onNavigate('agronomist')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.agronomist}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('soil')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.soil}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('crop-doctor')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.cropDoctor}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('irrigation')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.irrigation}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('crops')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.crops}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('weather')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.weather}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Project & Knowledge */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Resources & Mission
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-emerald-200/80">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.about} (Founder Profile & Vision)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.dashboard}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('knowledge')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.knowledge}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.contact}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.privacy}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('terms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.terms}
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenWelcome}
                  className="text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  Open Welcome Experience
                </button>
              </li>
              {onOpenThemeModal && (
                <li>
                  <button
                    onClick={onOpenThemeModal}
                    className="text-emerald-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <span>{language === 'uz' ? '🎨 Orqa fon rangini sozlash' : '🎨 Customize Background Theme'}</span>
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Multilingual & International reach */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Global Accessibility (8 Languages)
            </h4>
            <div className="grid grid-cols-2 gap-1.5">
              {languagesList.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                    language === lang.code
                      ? 'bg-emerald-800 text-white font-bold border border-emerald-600'
                      : 'bg-emerald-900/40 text-emerald-300 hover:bg-emerald-800/60'
                  }`}
                >
                  <span>{lang.flag}</span>
                  <span className="truncate">{lang.name}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-emerald-900/80 text-xs text-emerald-300/80 space-y-1">
              <div className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>Serving growers in 100+ countries</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Secure Server-Side Gemini Integration</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-400/80">
          <p>© 2026 AgroYordam AI. {t.footer.rights}</p>
          <p className="flex items-center gap-1">
            Built with dedication for global agriculture.
          </p>
        </div>
      </div>
    </footer>
  );
};
