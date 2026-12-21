import React, { useState } from 'react';
import {
  Droplets,
  Calendar,
  Layers,
  Thermometer,
  CloudRain,
  Sliders,
  CheckCircle,
  TrendingDown,
  Info,
  Clock,
  Gauge,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService } from '../services/storageService';

export const SmartIrrigationPage: React.FC = () => {
  const { t, language } = useLanguage();

  // Inputs
  const [cropType, setCropType] = useState('Cotton');
  const [growthStage, setGrowthStage] = useState<'Initial' | 'Vegetative' | 'Flowering' | 'Yield Formation' | 'Ripening'>('Flowering');
  const [soilType, setSoilType] = useState<'Sandy' | 'Loamy Sand' | 'Sandy Loam' | 'Loam' | 'Clay'>('Loam');
  const [currentMoisture, setCurrentMoisture] = useState<number>(38); // %
  const [temperature, setTemperature] = useState<number>(32); // °C
  const [recentRainfall, setRecentRainfall] = useState<number>(0); // mm
  const [irrigationMethod, setIrrigationMethod] = useState<'Drip' | 'Sprinkler' | 'Furrow'>('Drip');
  const [farmPlotAreaHa, setFarmPlotAreaHa] = useState<number>(5.0); // ha

  const [savedSuccess, setSavedSuccess] = useState(false);

  // FAO-56 Crop Coefficients (Kc)
  const cropKcValues: Record<string, Record<string, number>> = {
    Cotton: { Initial: 0.35, Vegetative: 0.75, Flowering: 1.20, 'Yield Formation': 0.95, Ripening: 0.65 },
    Wheat: { Initial: 0.30, Vegetative: 0.70, Flowering: 1.15, 'Yield Formation': 1.10, Ripening: 0.40 },
    Tomatoes: { Initial: 0.45, Vegetative: 0.80, Flowering: 1.15, 'Yield Formation': 1.10, Ripening: 0.80 },
    Corn: { Initial: 0.35, Vegetative: 0.85, Flowering: 1.20, 'Yield Formation': 1.05, Ripening: 0.60 },
    Potatoes: { Initial: 0.40, Vegetative: 0.75, Flowering: 1.15, 'Yield Formation': 1.10, Ripening: 0.75 },
    Rice: { Initial: 1.05, Vegetative: 1.15, Flowering: 1.25, 'Yield Formation': 1.10, Ripening: 0.90 },
  };

  // Method efficiencies
  const methodEfficiency = {
    Drip: 0.90, // 90% efficiency
    Sprinkler: 0.75, // 75% efficiency
    Furrow: 0.55, // 55% efficiency (high seepage and evaporation)
  };

  // Hargreaves / Penman estimated Reference Evapotranspiration (ETo mm/day)
  // Higher temp = higher ETo
  const calculateEto = (temp: number) => {
    if (temp <= 15) return 2.8;
    if (temp <= 25) return 4.5;
    if (temp <= 32) return 6.2;
    if (temp <= 38) return 7.8;
    return 9.2;
  };

  const eto = calculateEto(temperature);
  const kc = cropKcValues[cropType]?.[growthStage] || 1.0;
  // Crop Evapotranspiration (ETc) = ETo * Kc
  const rawEtc = eto * kc;
  // Effective rainfall deduction
  const effectiveRain = Math.max(0, recentRainfall * 0.7);
  // Net Irrigation Requirement (NIR) in mm/day
  const netDailyNeedMm = Math.max(0, rawEtc - effectiveRain);
  // Gross Irrigation Requirement accounting for system efficiency
  const efficiency = methodEfficiency[irrigationMethod];
  const grossDailyNeedMm = netDailyNeedMm / efficiency;

  // Volume in m3 per hectare (1 mm = 10 m3/ha)
  const dailyM3PerHa = Math.round(grossDailyNeedMm * 10);
  const weeklyM3Total = Math.round(dailyM3PerHa * 7 * farmPlotAreaHa);

  // Irrigation frequency and duration
  const getScheduleAdvice = () => {
    if (currentMoisture >= 65) {
      return {
        status: 'Adequate Moisture',
        hoursNeeded: 0,
        interval: 'Delay irrigation for 48 hours. Soil profile is currently near field capacity.',
        color: 'text-emerald-700',
        bg: 'bg-emerald-50',
      };
    }
    if (irrigationMethod === 'Drip') {
      const hoursPerDay = ((grossDailyNeedMm / 3.0) * 1.5).toFixed(1);
      return {
        status: 'Drip Regimen Active',
        hoursNeeded: Number(hoursPerDay),
        interval: `Run drip system for ${hoursPerDay} hours every morning (6:00 - 8:30 AM) to minimize daytime evaporation.`,
        color: 'text-blue-700',
        bg: 'bg-blue-50',
      };
    }
    if (irrigationMethod === 'Sprinkler') {
      const hoursPerSet = ((grossDailyNeedMm * 3) / 6.0).toFixed(1);
      return {
        status: 'Sprinkler Cycle Recommended',
        hoursNeeded: Number(hoursPerSet),
        interval: `Apply ${hoursPerSet} hours per sprinkler lateral every 3 days during night or low-wind dawn hours.`,
        color: 'text-indigo-700',
        bg: 'bg-indigo-50',
      };
    }
    // Furrow
    return {
      status: 'Basin / Furrow Irrigation',
      hoursNeeded: 6,
      interval: `Flood furrows at 5–6 day intervals. Utilize alternate furrow irrigation to save up to 30% water volume.`,
      color: 'text-amber-800',
      bg: 'bg-amber-50',
    };
  };

  const schedule = getScheduleAdvice();

  const handleLogToFarmDashboard = () => {
    storageService.addIrrigationLog({
      date: new Date().toISOString().split('T')[0],
      fieldName: `${cropType} Field (${farmPlotAreaHa} ha)`,
      volumeM3: Math.round(dailyM3PerHa * farmPlotAreaHa),
      durationHours: schedule.hoursNeeded || 3,
      method: `${irrigationMethod} (${growthStage} stage, ${grossDailyNeedMm.toFixed(1)} mm/day)`,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <Droplets className="w-4 h-4 text-emerald-600" />
          <span>Scientific Water Management • FAO-56 Engine</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.irrigation.title}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          {t.irrigation.subtitle}
        </p>
      </div>

      {/* Main Grid: Parameters on Left, Output KPIs on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Form Parameters */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-800 border-b border-zinc-100 pb-3">
              Crop & Environmental Inputs
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Crop */}
              <div>
                <label className="text-xs font-bold text-zinc-700 block mb-1">
                  {t.irrigation.cropSelect}
                </label>
                <select
                  value={cropType}
                  onChange={(e) => setCropType(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-zinc-50 cursor-pointer"
                >
                  <option value="Cotton">Cotton (G'o'za / Paxta)</option>
                  <option value="Wheat">Winter Wheat (Bug'doy)</option>
                  <option value="Tomatoes">Tomatoes (Pomidor)</option>
                  <option value="Corn">Corn / Maize (Makkajo'xori)</option>
                  <option value="Potatoes">Potatoes (Kartoshka)</option>
                  <option value="Rice">Rice (Sholi)</option>
                </select>
              </div>

              {/* Stage */}
              <div>
                <label className="text-xs font-bold text-zinc-700 block mb-1">
                  {t.irrigation.stageSelect}
                </label>
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-zinc-50 cursor-pointer"
                >
                  <option value="Initial">Initial (Germination / Emergence)</option>
                  <option value="Vegetative">Vegetative (Rapid Leaf Expansion)</option>
                  <option value="Flowering">Flowering / Squaring (Critical Peak)</option>
                  <option value="Yield Formation">Yield Formation (Fruit/Boll Bulking)</option>
                  <option value="Ripening">Ripening / Maturation</option>
                </select>
              </div>

              {/* Soil Texture */}
              <div>
                <label className="text-xs font-bold text-zinc-700 block mb-1">
                  {t.irrigation.soilSelect}
                </label>
                <select
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-zinc-50 cursor-pointer"
                >
                  <option value="Loam">Loam (Standard water-holding)</option>
                  <option value="Sandy Loam">Sandy Loam (Central Asian Oasis)</option>
                  <option value="Clay">Clay (Slow infiltration, high retention)</option>
                  <option value="Sandy">Sandy (High percolation, rapid drainage)</option>
                </select>
              </div>

              {/* Method */}
              <div>
                <label className="text-xs font-bold text-zinc-700 block mb-1">
                  {t.irrigation.methodSelect}
                </label>
                <select
                  value={irrigationMethod}
                  onChange={(e) => setIrrigationMethod(e.target.value as any)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-zinc-50 cursor-pointer"
                >
                  <option value="Drip">Drip Irrigation (90% Efficiency)</option>
                  <option value="Sprinkler">Center Pivot / Sprinkler (75% Efficiency)</option>
                  <option value="Furrow">Surface Furrow (55% Efficiency)</option>
                </select>
              </div>
            </div>

            {/* Environmental Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {/* Temperature */}
              <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/60 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>Temperature</span>
                  <span className="text-emerald-700 font-black">{temperature}°C</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="45"
                  value={temperature}
                  onChange={(e) => setTemperature(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[10px] text-zinc-400">ETo: {eto.toFixed(1)} mm/day</span>
              </div>

              {/* Soil Moisture */}
              <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/60 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>Soil Moisture</span>
                  <span className="text-emerald-700 font-black">{currentMoisture}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  value={currentMoisture}
                  onChange={(e) => setCurrentMoisture(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[10px] text-zinc-400">Target: 40 – 60%</span>
              </div>

              {/* Rain */}
              <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200/60 space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>Recent Rain</span>
                  <span className="text-emerald-700 font-black">{recentRainfall} mm</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  value={recentRainfall}
                  onChange={(e) => setRecentRainfall(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[10px] text-zinc-400">Effective: {effectiveRain.toFixed(1)} mm</span>
              </div>
            </div>

            {/* Farm Area */}
            <div className="pt-2 flex items-center justify-between">
              <div>
                <label className="text-xs font-bold text-zinc-700 block">
                  Field Area for Volume Calculation:
                </label>
                <span className="text-[11px] text-zinc-400">
                  Total hectares of this designated plot
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0.5"
                  max="500"
                  step="0.5"
                  value={farmPlotAreaHa}
                  onChange={(e) => setFarmPlotAreaHa(parseFloat(e.target.value) || 1)}
                  className="w-24 px-3 py-1.5 text-xs text-right font-bold rounded-lg border border-zinc-300"
                />
                <span className="text-xs font-bold text-zinc-600">ha</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col: Calculation Cards & Direct Logger */}
        <div className="space-y-6">
          {/* Daily & Weekly Need Output */}
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
              Irrigation Requirement
            </span>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <span className="text-[11px] text-emerald-800 font-semibold block">
                  {t.irrigation.dailyNeed}
                </span>
                <span className="text-2xl font-black text-emerald-950 mt-1 block">
                  {grossDailyNeedMm.toFixed(1)}{' '}
                  <span className="text-xs font-normal">mm/day</span>
                </span>
                <span className="text-[10px] text-emerald-700 mt-1 block">
                  {dailyM3PerHa} m³ / ha
                </span>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200">
                <span className="text-[11px] text-blue-800 font-semibold block">
                  {t.irrigation.weeklyVolume}
                </span>
                <span className="text-2xl font-black text-blue-950 mt-1 block">
                  {dailyM3PerHa * 7}{' '}
                  <span className="text-xs font-normal">m³/ha</span>
                </span>
                <span className="text-[10px] text-blue-700 mt-1 block">
                  Plot Total: {weeklyM3Total.toLocaleString()} m³
                </span>
              </div>
            </div>

            {/* Schedule Recommendation */}
            <div className={`p-4 rounded-xl border ${schedule.bg} space-y-1.5`}>
              <div className="flex items-center gap-1.5 text-xs font-bold">
                <Clock className="w-4 h-4 text-emerald-700" />
                <span className={schedule.color}>{schedule.status}</span>
              </div>
              <p className="text-xs text-zinc-700 leading-relaxed">
                {schedule.interval}
              </p>
            </div>

            {/* Efficiency rating badge */}
            <div className="p-3 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-between text-xs">
              <span className="text-zinc-600">{t.irrigation.efficiencyRating}:</span>
              <span className="font-bold text-emerald-700">
                {(efficiency * 100).toFixed(0)}% ({irrigationMethod})
              </span>
            </div>

            {/* Log to Farm Dashboard button */}
            <button
              onClick={handleLogToFarmDashboard}
              className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs"
            >
              <CheckCircle className="w-4 h-4" />
              <span>Log Session to Farm Dashboard</span>
            </button>

            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-700 text-center block">
                Logged to your Farm Dashboard records!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
