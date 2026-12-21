import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sprout, Sparkles, X, Compass, Info, ShieldCheck, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService } from '../services/storageService';
import { PageId } from '../types';

interface WelcomeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const { t, language } = useLanguage();
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const handleClose = () => {
    if (dontShowAgain) {
      storageService.setWelcomeDismissed(true);
    }
    onClose();
  };

  const handleExplore = () => {
    handleClose();
    onNavigate('home');
  };

  const handleAbout = () => {
    handleClose();
    onNavigate('about');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop with subtle blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-emerald-950/70 backdrop-blur-md transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.15 }}
            className="relative w-full max-w-2xl bg-gradient-to-b from-white via-emerald-50/40 to-white dark:from-zinc-900 dark:via-emerald-950/20 dark:to-zinc-900 rounded-3xl border border-emerald-200/80 dark:border-emerald-800/50 shadow-2xl overflow-hidden p-6 sm:p-8 z-10"
          >
            {/* Ambient background glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-green-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={handleClose}
              className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-emerald-100/60 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header / Logo Animation */}
            <div className="flex flex-col items-center text-center">
              <motion.div
                initial={{ rotate: -15, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', damping: 10 }}
                className="relative mb-4"
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-emerald-700 via-emerald-600 to-green-500 flex items-center justify-center shadow-lg shadow-emerald-700/30 text-white">
                  <Sprout className="w-10 h-10 animate-sway" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="absolute -top-1 -right-1 bg-amber-400 text-emerald-950 p-1.5 rounded-full shadow-md"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                </motion.div>
              </motion.div>

              {/* Title & Slogans */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Global Agritech Platform</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-white tracking-tight">
                AgroYordam <span className="text-emerald-600">AI</span>
              </h2>

              {/* Main Slogans */}
              <p className="text-base sm:text-lg font-semibold text-emerald-700 dark:text-emerald-400 mt-2">
                "{t.slogan}"
              </p>
              {language !== 'uz' && (
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 italic mt-0.5">
                  "{t.uzbekSlogan}"
                </p>
              )}
            </div>

            {/* Official Introduction Text */}
            <div className="my-6 p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-zinc-800/70 border border-emerald-100 dark:border-emerald-900/50 shadow-sm text-zinc-700 dark:text-zinc-300 space-y-3 leading-relaxed text-sm sm:text-base">
              <p className="font-medium text-emerald-900 dark:text-emerald-200">
                {t.welcome.greeting}
              </p>
              <p>{t.welcome.introText}</p>
              <p className="text-emerald-700 dark:text-emerald-400 font-medium">
                {t.welcome.missionLead}
              </p>
            </div>

            {/* Founder Credit badge */}
            <div className="flex items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-6">
              <span>{t.founderRole}:</span>
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                {t.founderName}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <button
                onClick={handleExplore}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-600/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Compass className="w-5 h-5" />
                <span>{t.welcome.exploreBtn}</span>
              </button>

              <button
                onClick={handleAbout}
                className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-100/70 hover:bg-emerald-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-emerald-900 dark:text-emerald-200 font-semibold text-sm sm:text-base border border-emerald-200 dark:border-zinc-700 transition-all cursor-pointer"
              >
                <Info className="w-5 h-5 text-emerald-600" />
                <span>{t.welcome.aboutBtn}</span>
              </button>
            </div>

            {/* Checkbox preference */}
            <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={dontShowAgain}
                  onChange={(e) => setDontShowAgain(e.target.checked)}
                  className="rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
                />
                <span>{t.welcome.dontShowAgain}</span>
              </label>

              <button
                onClick={handleClose}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                {t.welcome.close}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
