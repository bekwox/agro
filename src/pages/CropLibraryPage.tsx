import React, { useState } from 'react';
import {
  Sprout,
  Search,
  Filter,
  Calendar,
  Thermometer,
  Layers,
  Droplets,
  Bug,
  Award,
  Globe2,
  ChevronRight,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CROPS_DATA } from '../data/cropsData';
import { CropInfo } from '../types';

export const CropLibraryPage: React.FC = () => {
  const { t, language } = useLanguage();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedCropModal, setSelectedCropModal] = useState<CropInfo | null>(null);

  const categories = [
    { id: 'all', label: 'All Crops' },
    { id: 'cereal', label: 'Cereals & Grains' },
    { id: 'fiber', label: 'Industrial & Fiber' },
    { id: 'vegetable', label: 'Vegetables' },
    { id: 'legume', label: 'Legumes & Pulses' },
  ];

  const filteredCrops = CROPS_DATA.filter((crop) => {
    const cropName = (crop.name[language] || crop.name.en).toLowerCase();
    const matchesSearch = cropName.includes(searchTerm.toLowerCase()) || crop.id.includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || crop.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <Sprout className="w-4 h-4 text-emerald-600" />
          <span>Global Agronomic Encyclopedia</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          {t.crops.title}
        </h1>
        <p className="text-sm text-zinc-600 mt-1 max-w-2xl">
          {t.crops.subtitle}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-emerald-100 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.crops.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 bg-zinc-50"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-2xs'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Crop Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredCrops.map((crop) => {
          const localizedName = crop.name[language] || crop.name.en;
          return (
            <div
              key={crop.id}
              onClick={() => setSelectedCropModal(crop)}
              className="group bg-white rounded-2xl border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-xl transition-all cursor-pointer overflow-hidden flex flex-col"
            >
              <div className="relative h-44 w-full overflow-hidden bg-emerald-950">
                <img
                  src={crop.imageUrl}
                  alt={localizedName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-xs flex items-center justify-center text-xl shadow-xs">
                  {crop.icon}
                </div>
                <div className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-emerald-900/80 backdrop-blur-xs text-[10px] font-bold text-white uppercase tracking-wider">
                  {crop.category}
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-extrabold text-base text-zinc-900 group-hover:text-emerald-700 transition-colors">
                    {localizedName}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1 line-clamp-1">
                    Ideal Temp: {crop.climate.idealTemp}
                  </p>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-zinc-100 text-[11px] text-zinc-600">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Duration:</span>
                    <span className="font-semibold text-zinc-800">{crop.seasons.durationDays} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Yield:</span>
                    <span className="font-semibold text-emerald-700">{crop.harvesting.expectedYieldTonHa}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Soil pH:</span>
                    <span className="font-semibold text-zinc-800">{crop.soil.idealPh}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-bold text-emerald-700 group-hover:text-emerald-800">
                  <span>View Full Profile</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Crop Modal */}
      {selectedCropModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div
            onClick={() => setSelectedCropModal(null)}
            className="fixed inset-0 bg-emerald-950/70 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-emerald-200 overflow-y-auto z-10 p-6 sm:p-8 space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-zinc-100 pb-4">
              <div className="flex items-center gap-4">
                <span className="text-4xl">{selectedCropModal.icon}</span>
                <div>
                  <h2 className="text-2xl sm:text-3xl font-black text-zinc-950">
                    {selectedCropModal.name[language] || selectedCropModal.name.en}
                  </h2>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Category: {selectedCropModal.category} • Cycle: {selectedCropModal.seasons.durationDays} Days
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedCropModal(null)}
                className="p-2 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Grid of Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              {/* Seasons & Climate */}
              <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5 uppercase text-xs">
                  <Calendar className="w-4 h-4 text-emerald-700" />
                  <span>{t.crops.seasons}</span>
                </h4>
                <p><strong>Planting Window:</strong> {selectedCropModal.seasons.planting}</p>
                <p><strong>Harvest Window:</strong> {selectedCropModal.seasons.harvest}</p>
                <p><strong>Ideal Temperature:</strong> {selectedCropModal.climate.idealTemp}</p>
                <p><strong>Sunlight:</strong> {selectedCropModal.climate.sunlight}</p>
                <p><strong>Frost Tolerance:</strong> {selectedCropModal.climate.frostTolerance}</p>
              </div>

              {/* Soil & Nutrition */}
              <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-2">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5 uppercase text-xs">
                  <Layers className="w-4 h-4 text-emerald-700" />
                  <span>{t.crops.soilReq}</span>
                </h4>
                <p><strong>Optimal pH:</strong> {selectedCropModal.soil.idealPh}</p>
                <p><strong>Preferred Texture:</strong> {selectedCropModal.soil.preferredTexture}</p>
                <p><strong>Salinity Tolerance:</strong> {selectedCropModal.soil.salinityTolerance}</p>
                <p><strong>Nitrogen (N):</strong> {selectedCropModal.nutrition.nRate}</p>
                <p><strong>Phosphorus (P):</strong> {selectedCropModal.nutrition.pRate}</p>
                <p><strong>Potassium (K):</strong> {selectedCropModal.nutrition.kRate}</p>
              </div>

              {/* Irrigation Guidelines */}
              <div className="p-5 rounded-2xl bg-blue-50/50 border border-blue-100 space-y-2">
                <h4 className="font-bold text-blue-900 flex items-center gap-1.5 uppercase text-xs">
                  <Droplets className="w-4 h-4 text-blue-700" />
                  <span>{t.crops.irrigationGuide}</span>
                </h4>
                <p><strong>Seasonal Water Demand:</strong> {selectedCropModal.irrigation.waterNeedMm}</p>
                <p><strong>Recommended System:</strong> {selectedCropModal.irrigation.preferredSystem}</p>
                <div>
                  <strong>Critical Drought-Sensitive Stages:</strong>
                  <ul className="list-disc list-inside mt-1 text-zinc-600">
                    {selectedCropModal.irrigation.criticalStages.map((stage, i) => (
                      <li key={i}>{stage}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Harvest & Yield */}
              <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 space-y-2">
                <h4 className="font-bold text-amber-900 flex items-center gap-1.5 uppercase text-xs">
                  <Award className="w-4 h-4 text-amber-700" />
                  <span>{t.crops.harvestGuide}</span>
                </h4>
                <p><strong>Expected Average Yield:</strong> {selectedCropModal.harvesting.expectedYieldTonHa}</p>
                <p><strong>Maturity Indicators:</strong> {selectedCropModal.harvesting.indicators}</p>
                <p><strong>Post-Harvest Storage:</strong> {selectedCropModal.harvesting.handling}</p>
              </div>
            </div>

            {/* Disease & Pest Management */}
            <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-3">
              <h4 className="font-bold text-zinc-900 flex items-center gap-1.5 uppercase text-xs">
                <Bug className="w-4 h-4 text-rose-600" />
                <span>{t.crops.pestDisease} (Integrated Pest Management)</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCropModal.diseases.map((d, i) => (
                  <div key={i} className="p-3 bg-white rounded-xl border border-zinc-200 text-xs">
                    <span className="font-bold text-rose-700 block mb-1">{d.name}</span>
                    <p className="text-zinc-600 mb-1"><strong>Symptoms:</strong> {d.symptoms}</p>
                    <p className="text-emerald-700"><strong>Prevention:</strong> {d.prevention}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Regional Adaptation Notes */}
            <div className="p-4 rounded-xl bg-emerald-900 text-white text-xs sm:text-sm space-y-1.5">
              <span className="font-bold uppercase tracking-wider text-emerald-300 block">
                Regional Adaptation Strategy:
              </span>
              <p className="text-emerald-100 leading-relaxed">
                {selectedCropModal.regionalAdaptation.centralAsia ||
                  selectedCropModal.regionalAdaptation.mediterranean ||
                  'Adapt planting calendar to seasonal frost dates and local groundwater salinity.'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
