import React, { createContext, useContext, useEffect, useState } from 'react';

export interface ThemePreset {
  id: string;
  name: Record<string, string>;
  bgHex: string;
  isDark: boolean;
  borderPreview: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'emerald',
    name: {
      uz: 'Zümrad Tabiat (Asosiy)',
      en: 'Emerald Nature (Default)',
      ru: 'Изумрудная природа (По умолчанию)',
      tr: 'Zümrüt Doğa (Varsayılan)',
      ar: 'طبيعة الزمرد (الافتراضي)',
      es: 'Naturaleza Esmeralda (Predeterminado)',
      de: 'Smaragdnatur (Standard)',
      fr: 'Nature Émeraude (Défaut)',
    },
    bgHex: '#f0fdf4',
    isDark: false,
    borderPreview: '#22c55e',
  },
  {
    id: 'cleanWhite',
    name: {
      uz: 'Toza Oq',
      en: 'Pure White',
      ru: 'Чистый белый',
      tr: 'Saf Beyaz',
      ar: 'أبيض ناصع',
      es: 'Blanco Puro',
      de: 'Reines Weiß',
      fr: 'Blanc Pur',
    },
    bgHex: '#ffffff',
    isDark: false,
    borderPreview: '#e2e8f0',
  },
  {
    id: 'softSage',
    name: {
      uz: 'Momiq Dalalar (Adaçayı)',
      en: 'Soft Sage Earth',
      ru: 'Шалфейная земля',
      tr: 'Yumuşak Adaçayı',
      ar: 'أرضية المريمية الهادئة',
      es: 'Salvia Suave',
      de: 'Sanftes Salbeigrün',
      fr: 'Sauge Douce',
    },
    bgHex: '#f4f7f4',
    isDark: false,
    borderPreview: '#86efac',
  },
  {
    id: 'warmSoil',
    name: {
      uz: 'Iliq Tuproq / Qum',
      en: 'Warm Soil Sand',
      ru: 'Тёплая почва',
      tr: 'Ilık Toprak',
      ar: 'تربة دافئة',
      es: 'Tierra Cálida',
      de: 'Warme Erde',
      fr: 'Terre Chaude',
    },
    bgHex: '#fbf8f3',
    isDark: false,
    borderPreview: '#fcd34d',
  },
  {
    id: 'skyOasis',
    name: {
      uz: 'Moviy Oazis',
      en: 'Sky Oasis',
      ru: 'Небесный оазис',
      tr: 'Gök Vaha',
      ar: 'واحة السماء',
      es: 'Oasis Celeste',
      de: 'Himmelsoase',
      fr: 'Oasis Céleste',
    },
    bgHex: '#f0f9ff',
    isDark: false,
    borderPreview: '#7dd3fc',
  },
  {
    id: 'darkForest',
    name: {
      uz: 'Qorong‘u O‘rmon (Tungi)',
      en: 'Dark Forest (Night Mode)',
      ru: 'Тёмный лес (Ночной)',
      tr: 'Koyu Orman (Gece Modu)',
      ar: 'الغابة الداكنة (الوضع الليلي)',
      es: 'Bosque Oscuro (Modo Noche)',
      de: 'Dunkler Wald (Nacht)',
      fr: 'Forêt Sombre (Nuit)',
    },
    bgHex: '#062017',
    isDark: true,
    borderPreview: '#059669',
  },
  {
    id: 'midnightSlate',
    name: {
      uz: 'Yarim Tun (Qora rejim)',
      en: 'Midnight Slate (Deep Dark)',
      ru: 'Полночный сланец',
      tr: 'Gece Yarısı Koyu',
      ar: 'منتصف الليل الداكن',
      es: 'Pizarra de Medianoche',
      de: 'Mitternachtsschwarz',
      fr: 'Ardoise de Minuit',
    },
    bgHex: '#09090b',
    isDark: true,
    borderPreview: '#52525b',
  },
];

interface ThemeContextType {
  currentThemeId: string;
  customBgColor: string;
  activeBgColor: string;
  isDarkMode: boolean;
  setThemePreset: (id: string) => void;
  setCustomColor: (color: string) => void;
  resetTheme: () => void;
}

const STORAGE_KEYS = {
  THEME_ID: 'agroyordam_bg_theme_id',
  CUSTOM_BG: 'agroyordam_custom_bg_hex',
};

// Utility to calculate perceived luminance of HEX color
export function isColorDark(hex: string): boolean {
  let c = hex.replace('#', '');
  if (c.length === 3) {
    c = c.split('').map((char) => char + char).join('');
  }
  if (c.length !== 6) return false;
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  // ITU-R BT.709 formula
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luminance < 0.45;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentThemeId, setCurrentThemeId] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.THEME_ID) || 'emerald';
    } catch {
      return 'emerald';
    }
  });

  const [customBgColor, setCustomBgColor] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.CUSTOM_BG) || '#f0fdf4';
    } catch {
      return '#f0fdf4';
    }
  });

  // Determine active background color
  const activeBgColor = (() => {
    if (currentThemeId === 'custom') {
      return customBgColor;
    }
    const preset = THEME_PRESETS.find((p) => p.id === currentThemeId);
    return preset ? preset.bgHex : '#f0fdf4';
  })();

  // Determine if active background is dark
  const isDarkMode = (() => {
    if (currentThemeId === 'custom') {
      return isColorDark(customBgColor);
    }
    const preset = THEME_PRESETS.find((p) => p.id === currentThemeId);
    return preset ? preset.isDark : false;
  })();

  // Apply to DOM (body background and .dark class)
  useEffect(() => {
    document.body.style.backgroundColor = activeBgColor;
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [activeBgColor, isDarkMode]);

  const setThemePreset = (id: string) => {
    setCurrentThemeId(id);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME_ID, id);
    } catch {
      // ignore
    }
  };

  const setCustomColor = (color: string) => {
    setCurrentThemeId('custom');
    setCustomBgColor(color);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME_ID, 'custom');
      localStorage.setItem(STORAGE_KEYS.CUSTOM_BG, color);
    } catch {
      // ignore
    }
  };

  const resetTheme = () => {
    setThemePreset('emerald');
  };

  return (
    <ThemeContext.Provider
      value={{
        currentThemeId,
        customBgColor,
        activeBgColor,
        isDarkMode,
        setThemePreset,
        setCustomColor,
        resetTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
