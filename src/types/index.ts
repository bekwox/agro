export type LanguageCode = 'en' | 'uz' | 'ru' | 'tr' | 'ar' | 'es' | 'de' | 'fr';

export type PageId =
  | 'home'
  | 'about'
  | 'agronomist'
  | 'soil'
  | 'crop-doctor'
  | 'irrigation'
  | 'crops'
  | 'weather'
  | 'dashboard'
  | 'knowledge'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'admin';

export interface SoilRecord {
  id: string;
  date: string;
  location: string;
  fieldId?: string;
  isLabTested: boolean;
  ph: number;
  nitrogen: number; // mg/kg
  phosphorus: number; // mg/kg
  potassium: number; // mg/kg
  organicMatter: number; // %
  moisture: number; // %
  texture: 'Sandy' | 'Loamy Sand' | 'Sandy Loam' | 'Loam' | 'Silt Loam' | 'Clay';
  salinity: number; // dS/m (EC)
  notes?: string;
}

export interface CropInfo {
  id: string;
  name: {
    en: string;
    uz: string;
    ru: string;
    tr: string;
    ar: string;
    es: string;
    de: string;
    fr: string;
  };
  category: 'cereal' | 'fiber' | 'grain' | 'vegetable' | 'fruit' | 'legume';
  icon: string;
  imageUrl: string;
  seasons: {
    planting: string;
    harvest: string;
    durationDays: number;
  };
  climate: {
    idealTemp: string;
    minTemp: number;
    maxTemp: number;
    sunlight: string;
    frostTolerance: 'Sensitive' | 'Moderate' | 'Hardy';
  };
  soil: {
    idealPh: string;
    preferredTexture: string;
    drainage: string;
    salinityTolerance: 'Low' | 'Moderate' | 'High';
  };
  irrigation: {
    waterNeedMm: string;
    criticalStages: string[];
    preferredSystem: string;
  };
  nutrition: {
    nRate: string;
    pRate: string;
    kRate: string;
    microNutrients: string[];
  };
  diseases: Array<{
    name: string;
    symptoms: string;
    prevention: string;
  }>;
  pests: Array<{
    name: string;
    control: string;
  }>;
  harvesting: {
    indicators: string;
    handling: string;
    expectedYieldTonHa: string;
  };
  regionalAdaptation: Record<string, string>;
}

export interface FarmField {
  id: string;
  name: string;
  crop: string;
  areaHa: number;
  soilType: string;
  plantingDate: string;
  targetYieldTonHa: number;
  status: 'Vegetative' | 'Flowering' | 'Maturity' | 'Harvested' | 'Fallow';
}

export interface HarvestRecord {
  id: string;
  fieldId: string;
  fieldName: string;
  crop: string;
  harvestDate: string;
  yieldTon: number;
  yieldTonPerHa: number;
  qualityGrade: 'A' | 'B' | 'C';
  notes: string;
}

export interface IrrigationLog {
  id: string;
  date: string;
  fieldName: string;
  volumeM3: number;
  durationHours: number;
  method: string;
}

export interface KnowledgeArticle {
  id: string;
  title: Record<LanguageCode, string>;
  category: 'soil' | 'tech' | 'irrigation' | 'sustainable' | 'protection' | 'research';
  summary: Record<LanguageCode, string>;
  readTimeMin: number;
  date: string;
  author: string;
  content: Record<LanguageCode, string>;
  tags: string[];
}

export interface WeatherData {
  location: string;
  latitude: number;
  longitude: number;
  current: {
    temperature: number;
    apparentTemperature: number;
    humidity: number;
    windSpeed: number;
    precipitation: number;
    pressure: number;
    weatherCode: number;
    isDay: number;
  };
  daily: {
    dates: string[];
    maxTemp: number[];
    minTemp: number[];
    precipitation: number[];
    rainProbability: number[];
    windSpeed: number[];
    et0: number[];
    weatherCode: number[];
  };
  soilCondition: {
    soilTemperature: number;
    soilMoistureSurface: number;
  };
  agriAlerts: Array<{
    type: 'frost' | 'heat' | 'spray' | 'rain';
    severity: 'warning' | 'danger' | 'success';
    title: string;
    description: string;
  }>;
}
