import { FarmField, HarvestRecord, IrrigationLog, SoilRecord } from '../types';

export interface UserProfile {
  name: string;
  email: string;
  farmName: string;
  location: string;
  totalAreaHa: number;
  primaryCrops: string[];
  role: 'farmer' | 'agronomist' | 'admin';
  joinedDate: string;
}

export interface SavedRecommendation {
  id: string;
  date: string;
  title: string;
  crop?: string;
  source: 'agronomist' | 'crop-doctor' | 'soil';
  content: string;
}

const STORAGE_KEYS = {
  PROFILE: 'agroyordam_user_profile',
  FIELDS: 'agroyordam_farm_fields',
  SOIL_RECORDS: 'agroyordam_soil_records',
  HARVEST_RECORDS: 'agroyordam_harvest_records',
  IRRIGATION_LOGS: 'agroyordam_irrigation_logs',
  SAVED_ADVICE: 'agroyordam_saved_advice',
  FOUNDER_PHOTO: 'agroyordam_founder_photo',
  WELCOME_DISMISSED: 'agroyordam_welcome_dismissed',
};

// Default seed data
const DEFAULT_PROFILE: UserProfile = {
  name: 'Global Farmer & Grower',
  email: 'farmer@agroyordam.ai',
  farmName: 'AgroYordam Valley Farm',
  location: 'Tashkent Oasis, Central Asia',
  totalAreaHa: 45.5,
  primaryCrops: ['Wheat', 'Cotton', 'Tomatoes'],
  role: 'farmer',
  joinedDate: '2026-01-10',
};

const DEFAULT_FIELDS: FarmField[] = [
  {
    id: 'f1',
    name: 'North Valley Plot A (Wheat)',
    crop: 'Wheat (Winter)',
    areaHa: 18.0,
    soilType: 'Loam',
    plantingDate: '2025-10-20',
    targetYieldTonHa: 6.8,
    status: 'Vegetative',
  },
  {
    id: 'f2',
    name: 'South Basin Plot B (Cotton)',
    crop: 'Cotton',
    areaHa: 20.5,
    soilType: 'Alluvial Sandy Loam',
    plantingDate: '2026-04-12',
    targetYieldTonHa: 4.2,
    status: 'Vegetative',
  },
  {
    id: 'f3',
    name: 'East Greenhouse Complex (Tomatoes)',
    crop: 'Tomatoes',
    areaHa: 7.0,
    soilType: 'Sandy Loam + Compost',
    plantingDate: '2026-03-05',
    targetYieldTonHa: 85.0,
    status: 'Flowering',
  },
];

const DEFAULT_SOIL_RECORDS: SoilRecord[] = [
  {
    id: 's1',
    date: '2026-03-10',
    location: 'North Valley Plot A',
    fieldId: 'f1',
    isLabTested: true,
    ph: 6.8,
    nitrogen: 42,
    phosphorus: 28,
    potassium: 190,
    organicMatter: 2.1,
    moisture: 38,
    texture: 'Loam',
    salinity: 1.2,
    notes: 'Certified Regional Agronomy Lab sample #L-8942.',
  },
  {
    id: 's2',
    date: '2026-04-02',
    location: 'South Basin Plot B',
    fieldId: 'f2',
    isLabTested: false,
    ph: 7.8,
    nitrogen: 34,
    phosphorus: 19,
    potassium: 165,
    organicMatter: 1.4,
    moisture: 26,
    texture: 'Sandy Loam',
    salinity: 2.4,
    notes: 'Field telemetry sensor reading; moderate salinity detected.',
  },
];

const DEFAULT_HARVEST_RECORDS: HarvestRecord[] = [
  {
    id: 'h1',
    fieldId: 'f1',
    fieldName: 'North Valley Plot A (Wheat)',
    crop: 'Winter Wheat',
    harvestDate: '2025-06-28',
    yieldTon: 118.8,
    yieldTonPerHa: 6.6,
    qualityGrade: 'A',
    notes: 'First-class milling quality grain, 13.5% protein, 12% moisture.',
  },
  {
    id: 'h2',
    fieldId: 'f2',
    fieldName: 'South Basin Plot B (Cotton)',
    crop: 'Raw Cotton',
    harvestDate: '2025-10-15',
    yieldTon: 84.0,
    yieldTonPerHa: 4.1,
    qualityGrade: 'A',
    notes: 'High fiber uniformity, clean machine pick.',
  },
];

const DEFAULT_IRRIGATION_LOGS: IrrigationLog[] = [
  {
    id: 'i1',
    date: '2026-04-18',
    fieldName: 'East Greenhouse Complex (Tomatoes)',
    volumeM3: 420,
    durationHours: 3.5,
    method: 'Drip fertigation with balanced NPK',
  },
  {
    id: 'i2',
    date: '2026-04-22',
    fieldName: 'North Valley Plot A (Wheat)',
    volumeM3: 1100,
    durationHours: 6.0,
    method: 'Sprinkler application during stem elongation',
  },
];

export const storageService = {
  getProfile(): UserProfile {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
      return data ? JSON.parse(data) : DEFAULT_PROFILE;
    } catch {
      return DEFAULT_PROFILE;
    }
  },

  saveProfile(profile: UserProfile): void {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  },

  getFields(): FarmField[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.FIELDS);
      return data ? JSON.parse(data) : DEFAULT_FIELDS;
    } catch {
      return DEFAULT_FIELDS;
    }
  },

  saveFields(fields: FarmField[]): void {
    localStorage.setItem(STORAGE_KEYS.FIELDS, JSON.stringify(fields));
  },

  addField(field: Omit<FarmField, 'id'>): FarmField {
    const fields = this.getFields();
    const newField: FarmField = {
      ...field,
      id: 'f_' + Date.now(),
    };
    fields.push(newField);
    this.saveFields(fields);
    return newField;
  },

  deleteField(id: string): void {
    const fields = this.getFields().filter((f) => f.id !== id);
    this.saveFields(fields);
  },

  getSoilRecords(): SoilRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SOIL_RECORDS);
      return data ? JSON.parse(data) : DEFAULT_SOIL_RECORDS;
    } catch {
      return DEFAULT_SOIL_RECORDS;
    }
  },

  saveSoilRecord(record: Omit<SoilRecord, 'id'>): SoilRecord {
    const records = this.getSoilRecords();
    const newRecord: SoilRecord = {
      ...record,
      id: 'soil_' + Date.now(),
    };
    records.unshift(newRecord);
    localStorage.setItem(STORAGE_KEYS.SOIL_RECORDS, JSON.stringify(records));
    return newRecord;
  },

  getHarvestRecords(): HarvestRecord[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.HARVEST_RECORDS);
      return data ? JSON.parse(data) : DEFAULT_HARVEST_RECORDS;
    } catch {
      return DEFAULT_HARVEST_RECORDS;
    }
  },

  addHarvestRecord(record: Omit<HarvestRecord, 'id'>): HarvestRecord {
    const records = this.getHarvestRecords();
    const newRecord: HarvestRecord = {
      ...record,
      id: 'h_' + Date.now(),
    };
    records.unshift(newRecord);
    localStorage.setItem(STORAGE_KEYS.HARVEST_RECORDS, JSON.stringify(records));
    return newRecord;
  },

  getIrrigationLogs(): IrrigationLog[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.IRRIGATION_LOGS);
      return data ? JSON.parse(data) : DEFAULT_IRRIGATION_LOGS;
    } catch {
      return DEFAULT_IRRIGATION_LOGS;
    }
  },

  addIrrigationLog(log: Omit<IrrigationLog, 'id'>): IrrigationLog {
    const logs = this.getIrrigationLogs();
    const newLog: IrrigationLog = {
      ...log,
      id: 'irr_' + Date.now(),
    };
    logs.unshift(newLog);
    localStorage.setItem(STORAGE_KEYS.IRRIGATION_LOGS, JSON.stringify(logs));
    return newLog;
  },

  getSavedAdvice(): SavedRecommendation[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SAVED_ADVICE);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  },

  saveAdvice(advice: Omit<SavedRecommendation, 'id' | 'date'>): SavedRecommendation {
    const list = this.getSavedAdvice();
    const item: SavedRecommendation = {
      ...advice,
      id: 'adv_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
    };
    list.unshift(item);
    localStorage.setItem(STORAGE_KEYS.SAVED_ADVICE, JSON.stringify(list));
    return item;
  },

  getFounderPhoto(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.FOUNDER_PHOTO);
    } catch {
      return null;
    }
  },

  saveFounderPhoto(photoBase64: string): void {
    localStorage.setItem(STORAGE_KEYS.FOUNDER_PHOTO, photoBase64);
  },

  isWelcomeDismissed(): boolean {
    try {
      return localStorage.getItem(STORAGE_KEYS.WELCOME_DISMISSED) === 'true';
    } catch {
      return false;
    }
  },

  setWelcomeDismissed(dismissed: boolean): void {
    localStorage.setItem(STORAGE_KEYS.WELCOME_DISMISSED, dismissed ? 'true' : 'false');
  },

  exportAllData(): string {
    const data = {
      profile: this.getProfile(),
      fields: this.getFields(),
      soilRecords: this.getSoilRecords(),
      harvestRecords: this.getHarvestRecords(),
      irrigationLogs: this.getIrrigationLogs(),
      savedAdvice: this.getSavedAdvice(),
      exportDate: new Date().toISOString(),
      platform: 'AgroYordam AI',
      founder: 'Eraliyev Muhammadjon',
    };
    return JSON.stringify(data, null, 2);
  },
};
