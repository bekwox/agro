import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sprout,
  Sparkles,
  TestTube,
  Activity,
  Droplets,
  BookOpen,
  CloudSun,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Award,
  Layers,
  Leaf,
  CheckCircle2,
  Globe2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { PageId } from '../types';
import { CROPS_DATA } from '../data/cropsData';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenWelcome: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenWelcome }) => {
  const { t, language } = useLanguage();

  // Interactive Soil Quick Checker
  const [quickPh, setQuickPh] = useState<number>(6.8);
  const [quickTexture, setQuickTexture] = useState<string>('Loam');

  const getPhVerdict = (ph: number) => {
    if (ph < 5.5) return { label: 'Strongly Acidic', color: 'text-amber-600', advice: 'Apply agricultural lime (CaCO3) to raise pH.' };
    if (ph <= 7.2) return { label: 'Optimal Biological Range', color: 'text-emerald-600', advice: 'Excellent for nutrient uptake and soil microorganisms.' };
    if (ph <= 8.2) return { label: 'Mildly Alkaline / Calcareous', color: 'text-blue-600', advice: 'Monitor phosphorus and zinc availability; apply elemental sulfur or organic compost.' };
    return { label: 'High Saline / Alkaline', color: 'text-rose-600', advice: 'Requires gypsum application, deep drainage leaching, and salt-tolerant varieties.' };
  };

  const phVerdict = getPhVerdict(quickPh);

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-14 sm:pb-24">
        {/* Background decorative blurs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-100/60 via-green-50/20 to-transparent -z-10 blur-2xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            {/* Pill Banner */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-300/80 text-emerald-900 text-xs sm:text-sm font-semibold shadow-2xs"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>AgroYordam AI — International Agricultural Technology</span>
            </motion.div>

            {/* Slogan & Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black text-zinc-950 tracking-tight leading-[1.15]"
            >
              Smart Agriculture.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-700 via-emerald-600 to-green-500">
                Better Soil.
              </span>{' '}
              Higher Yields.
            </motion.h1>

            {/* Uzbek Slogan */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl font-medium text-emerald-800 italic"
            >
              "{t.uzbekSlogan}"
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="text-base sm:text-lg text-zinc-600 max-w-2xl mx-auto leading-relaxed"
            >
              An intelligent agricultural platform empowering farmers, agronomists, and growers worldwide with real-time AI crop diagnostics, soil chemistry evaluation, and precision irrigation.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2"
            >
              <button
                onClick={() => onNavigate('agronomist')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-700/25 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                <span>{t.nav.agronomist}</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <button
                onClick={() => onNavigate('soil')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-semibold text-sm sm:text-base border border-emerald-200 shadow-xs transition-all cursor-pointer"
              >
                <TestTube className="w-5 h-5 text-emerald-600" />
                <span>{t.nav.soil}</span>
              </button>

              <button
                onClick={() => onNavigate('crop-doctor')}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-100/70 hover:bg-emerald-100 text-emerald-900 font-semibold text-sm sm:text-base transition-all cursor-pointer"
              >
                <Activity className="w-5 h-5 text-emerald-600" />
                <span>{t.nav.cropDoctor}</span>
              </button>
            </motion.div>

            {/* Founder Note badge */}
            <div className="pt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
              <span>{t.founderRole}:</span>
              <button
                onClick={() => onNavigate('about')}
                className="font-bold text-emerald-800 hover:underline cursor-pointer"
              >
                {t.founderName}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Platform Modules Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
              Complete Intelligence Suite
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
              Modern Agronomy Powered by Artificial Intelligence
            </h2>
          </div>
          <p className="text-sm text-zinc-500 max-w-md">
            Engineered to safeguard soil microbial vitality, prevent crop disease outbreaks, and conserve precious water resources.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Soil Intelligence */}
          <div
            onClick={() => onNavigate('soil')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TestTube className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.soil}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              Laboratory & field sensor diagnostics for pH, NPK, organic humus, and electrical conductivity (EC). Generates scientific amendment plans.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Analyze Soil Chemistry</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 2: AI Crop Doctor */}
          <div
            onClick={() => onNavigate('crop-doctor')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.cropDoctor}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              Computer vision triage for early pathogen detection, leaf blights, rusts, and nutrient chlorosis with biological remediation protocols.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Upload Plant Photo</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 3: AI Agronomist */}
          <div
            onClick={() => onNavigate('agronomist')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.agronomist}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              Multilingual agricultural scientist providing localized advice on crop rotations, fertilizer stoichiometry, and IPM pest control.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Start Consultation</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 4: Smart Irrigation */}
          <div
            onClick={() => onNavigate('irrigation')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Droplets className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.irrigation}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              FAO-56 evapotranspiration calculation engine. Computes precise cubic meters per hectare to maximize water use efficiency.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Calculate Water Budget</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 5: Crop Library */}
          <div
            onClick={() => onNavigate('crops')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sprout className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.crops}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              Detailed agronomic manual for wheat, cotton, rice, corn, tomatoes, potatoes, soybeans, barley, vegetables, and orchard fruits.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Browse Encyclopedia</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card 6: Farm Dashboard */}
          <div
            onClick={() => onNavigate('dashboard')}
            className="group p-6 rounded-2xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-sm hover:shadow-xl transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors">
              {t.nav.dashboard}
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 mt-2 leading-relaxed">
              Farmer operation logs: track plots, monitor soil trends, log irrigation events, and benchmark harvest yields per hectare.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <span>Open Farm Operations</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Soil pH & Texture Simulator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-zinc-950 text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
              <TestTube className="w-3.5 h-3.5" />
              <span>Interactive Soil Quick Check</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Instant Soil pH & Fertility Guidance
            </h3>
            <p className="text-emerald-200/80 text-sm sm:text-base mt-2">
              Adjust your soil pH value to see immediate agronomic impacts on nutrient availability.
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/10 p-6 rounded-2xl backdrop-blur-xs border border-white/10">
              {/* Slider pH */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-emerald-200">Soil pH:</span>
                  <span className="text-2xl font-black text-amber-400">{quickPh.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min="4.0"
                  max="9.5"
                  step="0.1"
                  value={quickPh}
                  onChange={(e) => setQuickPh(parseFloat(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-emerald-800 rounded-lg"
                />
                <div className="flex justify-between text-[11px] text-emerald-300/70">
                  <span>4.0 (Acidic)</span>
                  <span>7.0 (Neutral)</span>
                  <span>9.5 (Alkaline)</span>
                </div>

                {/* Texture Select */}
                <div className="pt-2">
                  <label className="text-xs font-medium text-emerald-200 block mb-1">
                    Soil Texture:
                  </label>
                  <select
                    value={quickTexture}
                    onChange={(e) => setQuickTexture(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-emerald-950/70 border border-emerald-700 text-white text-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-400"
                  >
                    <option value="Sandy">Sandy (High drainage, low retention)</option>
                    <option value="Loam">Loam (Optimal balanced structure)</option>
                    <option value="Clay">Clay (High nutrient holding, slow drainage)</option>
                    <option value="Sandy Loam">Sandy Loam (Central Asian alluvial)</option>
                  </select>
                </div>
              </div>

              {/* Dynamic Assessment */}
              <div className="flex flex-col justify-between p-4 rounded-xl bg-black/30 border border-white/10">
                <div>
                  <div className="text-xs uppercase font-bold tracking-wider text-emerald-300 mb-1">
                    Agronomic Status
                  </div>
                  <div className={`text-lg font-bold ${phVerdict.color}`}>
                    {phVerdict.label}
                  </div>
                  <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                    {phVerdict.advice}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs text-emerald-300/80">Need a deep lab evaluation?</span>
                  <button
                    onClick={() => onNavigate('soil')}
                    className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Open Soil Suite
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-emerald-100 p-8 sm:p-12 shadow-md flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>Project Founder Profile</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
              Eraliyev Muhammadjon
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-emerald-700">
              Founder and Creator of AgroYordam AI
            </p>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed italic">
              "{t.founderDescription}"
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-800 group cursor-pointer"
              >
                <span>Read Full Project Vision & Values</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-72 flex flex-col items-center p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-800 to-green-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg mb-3">
              EM
            </div>
            <div className="font-bold text-zinc-900">Eraliyev Muhammadjon</div>
            <div className="text-xs text-emerald-700 mt-0.5">Founder & Creator</div>
            <div className="mt-4 pt-3 border-t border-emerald-200 w-full text-[11px] text-zinc-500">
              Dedicated to global agricultural sustainability and soil health.
            </div>
          </div>
        </div>
      </section>

      {/* Global Crop Library Preview Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900">
              Major World Crops Database
            </h3>
            <p className="text-xs sm:text-sm text-zinc-500">
              Explore scientifically backed growing profiles and protection guides.
            </p>
          </div>
          <button
            onClick={() => onNavigate('crops')}
            className="text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            <span>View All ({CROPS_DATA.length})</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {CROPS_DATA.slice(0, 4).map((crop) => (
            <div
              key={crop.id}
              onClick={() => onNavigate('crops')}
              className="group p-4 rounded-xl bg-white border border-emerald-100 hover:border-emerald-300 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl mb-2 block">{crop.icon}</span>
                <h4 className="font-bold text-sm text-zinc-900 group-hover:text-emerald-700 transition-colors">
                  {crop.name[language] || crop.name.en}
                </h4>
                <p className="text-[11px] text-zinc-500 mt-1">
                  Water: {crop.irrigation.waterNeedMm}
                </p>
              </div>
              <div className="mt-3 pt-2 border-t border-zinc-100 flex justify-between items-center text-[11px] text-emerald-700 font-medium">
                <span>Cycle: {crop.seasons.durationDays}d</span>
                <span>{crop.harvesting.expectedYieldTonHa}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
