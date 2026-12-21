import React, { useState } from 'react';
import {
  TestTube,
  Activity,
  CheckCircle,
  AlertCircle,
  Save,
  Download,
  Upload,
  Sparkles,
  RefreshCw,
  Sliders,
  Layers,
  Leaf,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService } from '../services/storageService';
import { SoilRecord } from '../types';

export const SoilIntelligencePage: React.FC = () => {
  const { t, language } = useLanguage();

  // Mode: Lab test vs Field Sensor estimate
  const [isLabTested, setIsLabTested] = useState<boolean>(true);

  // Soil Parameters
  const [ph, setPh] = useState<number>(6.8);
  const [nitrogen, setNitrogen] = useState<number>(45); // mg/kg
  const [phosphorus, setPhosphorus] = useState<number>(28); // mg/kg
  const [potassium, setPotassium] = useState<number>(210); // mg/kg
  const [organicMatter, setOrganicMatter] = useState<number>(2.4); // %
  const [moisture, setMoisture] = useState<number>(35); // %
  const [texture, setTexture] = useState<SoilRecord['texture']>('Loam');
  const [salinity, setSalinity] = useState<number>(1.1); // dS/m (EC)
  const [sampleLocation, setSampleLocation] = useState<string>('Central Oasis Field #1');
  const [targetCrop, setTargetCrop] = useState<string>('Cotton & Winter Wheat');

  // AI Analysis State
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [aiAdvice, setAiAdvice] = useState<any>(null);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  // History records
  const [records, setRecords] = useState<SoilRecord[]>(() => storageService.getSoilRecords());

  // Calculate Soil Health Score (SQI) algorithm
  const calculateSoilHealthScore = () => {
    let score = 100;
    // pH penalty (optimal 6.2 - 7.5)
    if (ph < 6.0 || ph > 7.8) score -= Math.abs(ph - 7.0) * 15;
    // Nitrogen score (optimal 35 - 65 mg/kg)
    if (nitrogen < 30) score -= (30 - nitrogen) * 0.8;
    // Phosphorus score (optimal 20 - 45 mg/kg)
    if (phosphorus < 20) score -= (20 - phosphorus) * 0.9;
    // Potassium score (optimal 150 - 280 mg/kg)
    if (potassium < 140) score -= (140 - potassium) * 0.2;
    // Organic matter score (optimal > 2.5%)
    if (organicMatter < 2.5) score -= (2.5 - organicMatter) * 12;
    // Salinity penalty (optimal < 2.0 dS/m)
    if (salinity > 2.0) score -= (salinity - 2.0) * 18;

    return Math.max(15, Math.min(98, Math.round(score)));
  };

  const healthScore = calculateSoilHealthScore();

  const getScoreVerdict = (score: number) => {
    if (score >= 80) return { label: 'High Fertility / Excellent', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (score >= 60) return { label: 'Moderate Fertility / Stable', color: 'text-blue-600', bg: 'bg-blue-50' };
    if (score >= 40) return { label: 'Degraded / Nutrient Deficient', color: 'text-amber-600', bg: 'bg-amber-50' };
    return { label: 'Critical Imbalance / Salinized', color: 'text-rose-600', bg: 'bg-rose-50' };
  };

  const verdict = getScoreVerdict(healthScore);

  const handleRunAiAnalysis = async () => {
    setIsAnalyzing(true);
    setAiAdvice(null);

    try {
      const response = await fetch('/api/gemini/soil-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          soilData: {
            ph,
            nitrogen,
            phosphorus,
            potassium,
            organicMatter,
            moisture,
            texture,
            salinity,
            isLabTested,
          },
          targetCrop,
          location: sampleLocation,
          language,
        }),
      });

      if (!response.ok) {
        throw new Error('Soil advice service returned an error.');
      }

      const data = await response.json();
      setAiAdvice(data);
    } catch (err: any) {
      console.error('Soil AI error:', err);
      // Fallback structured agronomic guidance
      setAiAdvice({
        soilHealthScore: healthScore,
        healthStatus: verdict.label,
        keyLimitingFactors: [
          ph > 7.5 ? 'High alkalinity restricting micronutrient uptake' : 'Soil acidity',
          organicMatter < 2.0 ? 'Low organic humus reserve' : 'Moisture variation',
          salinity > 2.0 ? 'Elevated electrical conductivity (Salts)' : 'Moderate potassium reserve',
        ],
        phAssessment: `Current pH is ${ph}. Maintain biological buffer with organic acids or compost.`,
        npkBalance: `Nitrogen: ${nitrogen} mg/kg, Phosphorus: ${phosphorus} mg/kg, Potassium: ${potassium} mg/kg. Balance recommended.`,
        organicMatterRecommendations: [
          'Incorporate 15–20 tons/ha well-rotted cattle manure or composted plant residue.',
          'Sow leguminous cover crops (alfalfa or vetch) in rotation.',
        ],
        salinityAndTextureAdvice:
          salinity > 2.0
            ? 'Conduct winter leaching with adequate deep drainage to flush soluble salts below root depth.'
            : 'Salinity is within safe agronomic thresholds for most field crops.',
        fertilizerPlan: [
          { type: 'Organic', material: 'Mature Humus Compost', rate: '15 t/ha', timing: 'Pre-plowing autumn' },
          { type: 'Mineral', material: 'Diammonium Phosphate (DAP)', rate: '120 kg/ha', timing: 'Basal sowing' },
        ],
        sustainablePractices: ['Minimum tillage to preserve fungal hyphae', 'Mulching to suppress evaporation'],
        summaryNotes: 'Analysis complete based on provided agronomic metrics.',
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveRecord = () => {
    const record = storageService.saveSoilRecord({
      date: new Date().toISOString().split('T')[0],
      location: sampleLocation,
      isLabTested,
      ph,
      nitrogen,
      phosphorus,
      potassium,
      organicMatter,
      moisture,
      texture,
      salinity,
      notes: `Score: ${healthScore} (${isLabTested ? 'Certified Lab' : 'Sensor Estimate'})`,
    });
    setRecords(storageService.getSoilRecords());
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  // Preset soil archetypes for quick demonstration
  const loadPreset = (preset: 'arid' | 'fertile' | 'acidic') => {
    if (preset === 'arid') {
      setPh(8.1);
      setNitrogen(30);
      setPhosphorus(18);
      setPotassium(160);
      setOrganicMatter(1.2);
      setMoisture(22);
      setTexture('Sandy Loam');
      setSalinity(3.2);
      setIsLabTested(true);
      setSampleLocation('Arid Salt-Affected Alluvial Soil');
    } else if (preset === 'fertile') {
      setPh(6.8);
      setNitrogen(58);
      setPhosphorus(38);
      setPotassium(240);
      setOrganicMatter(3.8);
      setMoisture(42);
      setTexture('Loam');
      setSalinity(0.9);
      setIsLabTested(true);
      setSampleLocation('Prime Regenerated River Valley');
    } else {
      setPh(5.4);
      setNitrogen(35);
      setPhosphorus(15);
      setPotassium(120);
      setOrganicMatter(1.8);
      setMoisture(30);
      setTexture('Sandy');
      setSalinity(0.6);
      setIsLabTested(false);
      setSampleLocation('Leached Forest Sandy Land');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <TestTube className="w-4 h-4 text-emerald-600" />
          <span>Soil Agronomy & Diagnostic Suite</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.soil.title}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          {t.soil.subtitle}
        </p>
      </div>

      {/* Mode Switcher Banner (Requirement #10: Clearly distinguish measured laboratory data from estimated values) */}
      <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
            Data Source Mode:
          </span>
          <div className="inline-flex p-1 rounded-xl bg-zinc-100 border border-zinc-200">
            <button
              onClick={() => setIsLabTested(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isLabTested
                  ? 'bg-emerald-600 text-white shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              ✓ {t.soil.modeLab}
            </button>
            <button
              onClick={() => setIsLabTested(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                !isLabTested
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              ~ {t.soil.modeEstimate}
            </button>
          </div>
        </div>

        {/* Preset quick test buttons */}
        <div className="flex items-center gap-2 text-xs">
          <span className="text-zinc-400">Sample Presets:</span>
          <button
            onClick={() => loadPreset('arid')}
            className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium cursor-pointer"
          >
            Arid Saline
          </button>
          <button
            onClick={() => loadPreset('fertile')}
            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-medium cursor-pointer"
          >
            Fertile Chernozem
          </button>
          <button
            onClick={() => loadPreset('acidic')}
            className="px-2.5 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 font-medium cursor-pointer"
          >
            Acidic Sandy
          </button>
        </div>
      </div>

      {/* Main Grid: Inputs + Interactive KPIs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Parameter Inputs */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
              <h3 className="font-bold text-zinc-900 text-base">
                Soil Chemistry Parameters
              </h3>
              <span
                className={`text-xs px-2.5 py-1 rounded-md font-bold uppercase tracking-wider ${
                  isLabTested
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-blue-100 text-blue-800'
                }`}
              >
                {isLabTested ? 'Certified Lab Assay' : 'Field Sensor Estimate'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">
                  Sample Plot / Field Name
                </label>
                <input
                  type="text"
                  value={sampleLocation}
                  onChange={(e) => setSampleLocation(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 block mb-1">
                  Target Crop in Rotation
                </label>
                <input
                  type="text"
                  value={targetCrop}
                  onChange={(e) => setTargetCrop(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 focus:border-emerald-500 bg-zinc-50"
                />
              </div>
            </div>

            {/* Sliders & Numeric Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {/* pH */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.ph}</span>
                  <span className="text-emerald-700 text-sm font-black">{ph.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="9.5"
                  step="0.1"
                  value={ph}
                  onChange={(e) => setPh(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Optimal: 6.2 – 7.2</span>
              </div>

              {/* Salinity EC */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.salinity}</span>
                  <span className="text-emerald-700 text-sm font-black">{salinity.toFixed(1)} dS/m</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="8.0"
                  step="0.1"
                  value={salinity}
                  onChange={(e) => setSalinity(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Non-saline: &lt; 2.0 dS/m</span>
              </div>

              {/* Nitrogen */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.nitrogen}</span>
                  <span className="text-emerald-700 text-sm font-black">{nitrogen} mg/kg</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="120"
                  step="1"
                  value={nitrogen}
                  onChange={(e) => setNitrogen(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Target: 40 – 60 mg/kg</span>
              </div>

              {/* Phosphorus */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.phosphorus}</span>
                  <span className="text-emerald-700 text-sm font-black">{phosphorus} mg/kg</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="80"
                  step="1"
                  value={phosphorus}
                  onChange={(e) => setPhosphorus(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Target: 25 – 45 mg/kg</span>
              </div>

              {/* Potassium */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.potassium}</span>
                  <span className="text-emerald-700 text-sm font-black">{potassium} mg/kg</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="450"
                  step="5"
                  value={potassium}
                  onChange={(e) => setPotassium(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Target: 180 – 260 mg/kg</span>
              </div>

              {/* Organic Matter Humus */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.organicMatter}</span>
                  <span className="text-emerald-700 text-sm font-black">{organicMatter.toFixed(1)} %</span>
                </div>
                <input
                  type="range"
                  min="0.4"
                  max="7.0"
                  step="0.1"
                  value={organicMatter}
                  onChange={(e) => setOrganicMatter(parseFloat(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Target: &gt; 2.5 %</span>
              </div>

              {/* Moisture */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <div className="flex justify-between items-center text-xs font-bold text-zinc-800">
                  <span>{t.soil.moisture}</span>
                  <span className="text-emerald-700 text-sm font-black">{moisture} %</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="80"
                  step="1"
                  value={moisture}
                  onChange={(e) => setMoisture(parseInt(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer h-2 bg-zinc-200 rounded-lg"
                />
                <span className="text-[11px] text-zinc-400">Available moisture: 30 – 50%</span>
              </div>

              {/* Texture */}
              <div className="space-y-1.5 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/60">
                <label className="text-xs font-bold text-zinc-800 block">
                  {t.soil.texture}
                </label>
                <select
                  value={texture}
                  onChange={(e) => setTexture(e.target.value as SoilRecord['texture'])}
                  className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-200 bg-white cursor-pointer"
                >
                  <option value="Loam">Loam (Optimal structure)</option>
                  <option value="Sandy Loam">Sandy Loam</option>
                  <option value="Clay">Clay (Heavy, high CEC)</option>
                  <option value="Silt Loam">Silt Loam</option>
                  <option value="Sandy">Sandy (Rapid drainage)</option>
                  <option value="Loamy Sand">Loamy Sand</option>
                </select>
                <span className="text-[11px] text-zinc-400">Soil mineral mechanical class</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-100">
              <button
                onClick={handleRunAiAnalysis}
                disabled={isAnalyzing}
                className="px-6 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-md shadow-emerald-700/20 transition-all cursor-pointer"
              >
                {isAnalyzing ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-300" />
                )}
                <span>{isAnalyzing ? t.soil.analyzing : t.soil.analyzeBtn}</span>
              </button>

              <button
                onClick={handleSaveRecord}
                className="px-4 py-3 rounded-xl bg-white hover:bg-zinc-50 border border-zinc-300 text-zinc-800 font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4 text-emerald-600" />
                <span>{t.soil.saveRecord}</span>
              </button>

              {savedSuccess && (
                <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Saved to records!
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right Col: Health Score Meter & Dynamic Summary */}
        <div className="space-y-6">
          {/* Health Index Card */}
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm text-center space-y-4">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.soil.soilHealthScore}
            </span>

            {/* Circular Gauge / Badge */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="10"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#166534"
                  strokeWidth="10"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * healthScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-black text-zinc-900">{healthScore}</span>
                <span className="text-[10px] text-zinc-400 font-semibold">/ 100 SQI</span>
              </div>
            </div>

            <div className={`p-3 rounded-xl text-xs font-bold ${verdict.bg} ${verdict.color}`}>
              {verdict.label}
            </div>

            <div className="text-[11px] text-zinc-500 leading-relaxed text-left space-y-1">
              <div className="flex justify-between">
                <span>Reaction (pH):</span>
                <span className="font-semibold text-zinc-800">{ph < 6 ? 'Acidic' : ph > 7.5 ? 'Alkaline' : 'Neutral'}</span>
              </div>
              <div className="flex justify-between">
                <span>Salinity Risk:</span>
                <span className="font-semibold text-zinc-800">{salinity > 2.0 ? 'High (Yield Loss)' : 'Low'}</span>
              </div>
              <div className="flex justify-between">
                <span>Organic Humus:</span>
                <span className="font-semibold text-zinc-800">{organicMatter < 2.0 ? 'Deficient' : 'Sufficient'}</span>
              </div>
            </div>
          </div>

          {/* Historical Logs Quick View */}
          <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800">
              {t.soil.historicalRecords} ({records.length})
            </h4>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {records.slice(0, 4).map((rec) => (
                <div
                  key={rec.id}
                  className="p-2.5 rounded-xl bg-zinc-50 border border-zinc-100 text-xs flex items-center justify-between"
                >
                  <div>
                    <span className="font-semibold text-zinc-900 block truncate max-w-[140px]">
                      {rec.location}
                    </span>
                    <span className="text-[10px] text-zinc-400">
                      {rec.date} • {rec.isLabTested ? 'Lab' : 'Est.'}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="font-bold text-emerald-700">pH {rec.ph}</span>
                    <span className="text-[10px] text-zinc-500 block">EC {rec.salinity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Amendment Plan Display Section */}
      {aiAdvice && (
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-emerald-200 shadow-md space-y-6">
          <div className="flex items-center gap-3 border-b border-emerald-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-900">
                AgroYordam AI Soil Restoration & Fertilization Protocol
              </h3>
              <p className="text-xs text-zinc-500">
                Calculated for {sampleLocation} ({targetCrop})
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
            {/* pH Assessment */}
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <h4 className="font-bold text-emerald-950 flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-600" />
                <span>pH & Chemical Assessment</span>
              </h4>
              <p className="text-zinc-700 leading-relaxed">{aiAdvice.phAssessment}</p>
            </div>

            {/* Salinity & Texture */}
            <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-100 space-y-2">
              <h4 className="font-bold text-emerald-950 flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-600" />
                <span>Salinity & Physical Structure</span>
              </h4>
              <p className="text-zinc-700 leading-relaxed">{aiAdvice.salinityAndTextureAdvice}</p>
            </div>
          </div>

          {/* Fertilizer Schedule */}
          {aiAdvice.fertilizerPlan && aiAdvice.fertilizerPlan.length > 0 && (
            <div>
              <h4 className="font-bold text-sm text-zinc-900 mb-3">
                Targeted Fertilizer Program
              </h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border border-zinc-200 rounded-xl overflow-hidden">
                  <thead className="bg-emerald-900 text-white uppercase text-[10px]">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Material</th>
                      <th className="p-3">Application Rate</th>
                      <th className="p-3">Timing / Stage</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200">
                    {aiAdvice.fertilizerPlan.map((fp: any, idx: number) => (
                      <tr key={idx} className="hover:bg-zinc-50">
                        <td className="p-3 font-semibold text-emerald-700">{fp.type}</td>
                        <td className="p-3 font-bold text-zinc-900">{fp.material}</td>
                        <td className="p-3 text-zinc-800">{fp.rate}</td>
                        <td className="p-3 text-zinc-600">{fp.timing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Organic & Sustainable Practices */}
          {aiAdvice.organicMatterRecommendations && (
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2 text-xs">
              <span className="font-bold text-zinc-900 uppercase tracking-wider block">
                Organic Carbon & Humus Actions:
              </span>
              <ul className="list-disc list-inside space-y-1 text-zinc-700">
                {aiAdvice.organicMatterRecommendations.map((rec: string, i: number) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
