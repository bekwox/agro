import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Palette,
  X,
  Check,
  RotateCcw,
  Sun,
  Moon,
  Sparkles,
  Eye,
} from 'lucide-react';
import { useTheme, THEME_PRESETS } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ThemeSelectorModal: React.FC<ThemeSelectorModalProps> = ({ isOpen, onClose }) => {
  const { currentThemeId, customBgColor, activeBgColor, isDarkMode, setThemePreset, setCustomColor, resetTheme } = useTheme();
  const { language } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-emerald-950/70 backdrop-blur-sm transition-opacity"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative w-full max-w-lg bg-white dark:bg-zinc-900 rounded-3xl border border-emerald-200 dark:border-emerald-800 shadow-2xl overflow-hidden p-6 sm:p-8 z-10 space-y-6 text-zinc-900 dark:text-zinc-100"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-700 to-green-500 text-white flex items-center justify-center shadow-md">
                  <Palette className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-black text-zinc-900 dark:text-white">
                    {language === 'uz' ? 'Orqa Fon Rangini Sozlash' : 'Customize Background Theme'}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {language === 'uz'
                      ? 'Saytning orqa foni rangini xohishingizga ko‘ra o‘zgartiring'
                      : 'Choose an agricultural palette or pick any custom color'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Presets Grid */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  {language === 'uz' ? 'Tayyor Ranglar To‘plami' : 'Preset Agricultural Themes'}
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  {isDarkMode ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                  {isDarkMode ? 'Dark Mode' : 'Light Mode'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {THEME_PRESETS.map((preset) => {
                  const isSelected = currentThemeId === preset.id;
                  const localizedName = preset.name[language] || preset.name.en;

                  return (
                    <button
                      key={preset.id}
                      onClick={() => setThemePreset(preset.id)}
                      className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-50/80 dark:bg-emerald-950/40 ring-2 ring-emerald-500 shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-700 hover:border-emerald-300 dark:hover:border-emerald-700 bg-white dark:bg-zinc-800'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-7 h-7 rounded-lg border shadow-2xs shrink-0 flex items-center justify-center"
                          style={{
                            backgroundColor: preset.bgHex,
                            borderColor: preset.borderPreview,
                          }}
                        >
                          {isSelected && (
                            <Check
                              className={`w-4 h-4 ${
                                preset.isDark ? 'text-white' : 'text-emerald-800'
                              }`}
                            />
                          )}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-zinc-900 dark:text-white block">
                            {localizedName}
                          </span>
                          <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block uppercase">
                            {preset.bgHex} • {preset.isDark ? 'Dark' : 'Light'}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Color Picker Section */}
            <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{language === 'uz' ? 'Ixtiyoriy Maxsus Rang Tanlash' : 'Pick Any Custom Color'}</span>
                </span>
                <span className="text-[11px] text-zinc-400">HEX Code</span>
              </div>

              <div className="flex items-center gap-3">
                {/* HTML5 Native Color Picker */}
                <div className="relative w-12 h-12 rounded-xl overflow-hidden border-2 border-zinc-300 dark:border-zinc-600 shrink-0 shadow-xs cursor-pointer">
                  <input
                    type="color"
                    value={customBgColor.startsWith('#') ? customBgColor : '#f0fdf4'}
                    onChange={(e) => setCustomColor(e.target.value)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div
                    className="w-full h-full"
                    style={{ backgroundColor: customBgColor }}
                  />
                </div>

                {/* HEX Text Input */}
                <div className="flex-1 flex items-center gap-2">
                  <input
                    type="text"
                    value={customBgColor}
                    onChange={(e) => {
                      const val = e.target.value;
                      setCustomColor(val);
                    }}
                    placeholder="#f0fdf4"
                    className="w-full px-3.5 py-2 text-xs font-mono font-bold rounded-xl border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-900 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  onClick={() => setCustomColor(customBgColor)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  {language === 'uz' ? 'Qo‘llash' : 'Apply'}
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                <Eye className="w-3.5 h-3.5 text-emerald-600" />
                <span>
                  {language === 'uz'
                    ? 'Matn va elementlar kontrasti avtomatik ravishda moslashtiriladi.'
                    : 'Text and card contrast will adapt automatically to your color choice.'}
                </span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-2 flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800 text-xs">
              <button
                onClick={resetTheme}
                className="flex items-center gap-1.5 text-zinc-500 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors cursor-pointer font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{language === 'uz' ? 'Asl holatga qaytarish' : 'Reset to Default'}</span>
              </button>

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold transition-all cursor-pointer shadow-xs"
              >
                {language === 'uz' ? 'Tayyor / Yopish' : 'Done'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
