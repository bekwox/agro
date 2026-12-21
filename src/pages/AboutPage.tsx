import React, { useState, useRef } from 'react';
import {
  Sprout,
  ShieldCheck,
  Target,
  Compass,
  Lightbulb,
  HeartHandshake,
  GraduationCap,
  Leaf,
  Globe2,
  Upload,
  User,
  CheckCircle,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService } from '../services/storageService';
import { PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const { t, language } = useLanguage();
  const [founderPhoto, setFounderPhoto] = useState<string | null>(() => storageService.getFounderPhoto());
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        setFounderPhoto(base64);
        storageService.saveFounderPhoto(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setFounderPhoto(null);
    localStorage.removeItem('agroyordam_founder_photo');
  };

  const valuesIcons = [
    <Lightbulb className="w-6 h-6 text-emerald-600" />,
    <Leaf className="w-6 h-6 text-emerald-600" />,
    <GraduationCap className="w-6 h-6 text-emerald-600" />,
    <Globe2 className="w-6 h-6 text-emerald-600" />,
    <Sprout className="w-6 h-6 text-emerald-600" />,
    <HeartHandshake className="w-6 h-6 text-emerald-600" />,
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Sprout className="w-4 h-4" />
          <span>About AgroYordam AI</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-zinc-950 tracking-tight">
          {t.about.heroTitle}
        </h1>
        <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
          {t.about.heroSubtitle}
        </p>
      </div>

      {/* Founder Profile Section (Dedicated requirement #4) */}
      <section className="rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-zinc-950 text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          {/* Founder Photo & Upload */}
          <div className="flex flex-col items-center text-center space-y-3 shrink-0">
            <div className="relative group">
              {founderPhoto ? (
                <img
                  src={founderPhoto}
                  alt={t.founderName}
                  className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl object-cover border-4 border-emerald-500 shadow-xl"
                />
              ) : (
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-tr from-emerald-800 to-green-600 border-4 border-emerald-500/80 shadow-xl flex flex-col items-center justify-center text-white">
                  <User className="w-16 h-16 opacity-80" />
                  <span className="text-xs font-bold mt-1 text-emerald-200">
                    {t.founderName}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoUpload}
                accept="image/*"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 rounded-lg bg-emerald-800/80 hover:bg-emerald-700 text-emerald-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t.about.founderPhotoUpload}</span>
              </button>
              {founderPhoto && (
                <button
                  onClick={removePhoto}
                  className="px-2 py-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white text-xs cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Founder Text */}
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              {t.about.founderTitle}
            </div>

            <div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
                {t.founderName}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-emerald-400 mt-0.5">
                {t.founderRole}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-emerald-100 text-sm sm:text-base leading-relaxed italic">
              "{t.founderDescription}"
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs text-emerald-300/80 justify-center md:justify-start">
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Project Visionary
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                AgTech & AI Integration
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                Global Agricultural Sustainability
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, and Values Section (Requirement #5) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900">
            Mission, Vision & Core Values
          </h2>
          <p className="text-sm text-zinc-500 mt-1">
            The foundational pillars guiding every algorithm and agronomic decision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Mission Card */}
          <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <Target className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              {t.about.mission}
            </span>
            <h3 className="text-xl font-bold text-zinc-900 mt-1 mb-3">
              Democratizing Agrotechnology
            </h3>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {t.about.missionDesc}
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase">
              {t.about.vision}
            </span>
            <h3 className="text-xl font-bold text-zinc-900 mt-1 mb-3">
              A Sustainable Global Agriculture
            </h3>
            <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
              {t.about.visionDesc}
            </p>
          </div>
        </div>

        {/* 6 Core Values */}
        <div className="pt-6">
          <h3 className="text-lg font-bold text-zinc-900 text-center mb-6">
            Our Guiding Values
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {t.about.valuesList.map((val, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 text-center flex flex-col items-center justify-center hover:bg-emerald-100/70 transition-colors"
              >
                <div className="mb-2.5">{valuesIcons[idx]}</div>
                <span className="text-xs sm:text-sm font-bold text-emerald-950">
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Explanation: What, Why, How, Who, Future */}
      <section className="space-y-12 pt-6">
        {/* What is AgroYordam AI */}
        <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3">
          <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900">
            {t.about.whatIsTitle}
          </h3>
          <p className="text-zinc-600 leading-relaxed text-sm sm:text-base">
            {t.about.whatIsText}
          </p>
        </div>

        {/* Why was it created & Problems solved */}
        <div className="space-y-6">
          <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-3">
            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900">
              {t.about.whyCreatedTitle}
            </h3>
            <p className="text-zinc-600 leading-relaxed text-sm sm:text-base">
              {t.about.whyCreatedText}
            </p>
          </div>

          {/* 4 Problems */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl bg-white border border-emerald-100 shadow-2xs">
              <div className="text-xs font-bold text-emerald-700 uppercase mb-1">
                Problem 01
              </div>
              <h4 className="font-bold text-zinc-900 text-sm mb-1">
                {t.about.problem1}
              </h4>
              <p className="text-xs text-zinc-600">{t.about.problem1Desc}</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-emerald-100 shadow-2xs">
              <div className="text-xs font-bold text-emerald-700 uppercase mb-1">
                Problem 02
              </div>
              <h4 className="font-bold text-zinc-900 text-sm mb-1">
                {t.about.problem2}
              </h4>
              <p className="text-xs text-zinc-600">{t.about.problem2Desc}</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-emerald-100 shadow-2xs">
              <div className="text-xs font-bold text-emerald-700 uppercase mb-1">
                Problem 03
              </div>
              <h4 className="font-bold text-zinc-900 text-sm mb-1">
                {t.about.problem3}
              </h4>
              <p className="text-xs text-zinc-600">{t.about.problem3Desc}</p>
            </div>

            <div className="p-5 rounded-xl bg-white border border-emerald-100 shadow-2xs">
              <div className="text-xs font-bold text-emerald-700 uppercase mb-1">
                Problem 04
              </div>
              <h4 className="font-bold text-zinc-900 text-sm mb-1">
                {t.about.problem4}
              </h4>
              <p className="text-xs text-zinc-600">{t.about.problem4Desc}</p>
            </div>
          </div>
        </div>

        {/* How AI Supports Agriculture & Who can use */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-zinc-900">
              {t.about.howAiTitle}
            </h3>
            <p className="text-zinc-600 leading-relaxed text-sm sm:text-base">
              {t.about.howAiText}
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <h3 className="text-xl font-bold text-zinc-900">
              {t.about.whoCanUseTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-600">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.about.who1}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.about.who2}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.about.who3}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{t.about.who4}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Future Goals */}
        <div className="p-8 rounded-2xl bg-gradient-to-r from-emerald-50 via-green-50 to-emerald-50 border border-emerald-200 shadow-xs space-y-3">
          <h3 className="text-xl font-bold text-emerald-950">
            {t.about.futureGoalsTitle}
          </h3>
          <p className="text-zinc-700 leading-relaxed text-sm sm:text-base">
            {t.about.futureGoalsText}
          </p>
          <div className="pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 text-sm font-bold text-emerald-800 hover:underline cursor-pointer"
            >
              <span>Partner With AgroYordam AI</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
