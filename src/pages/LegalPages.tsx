import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const PrivacyPolicyPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-zinc-200 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Legal & Compliance</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          AgroYordam AI Privacy Policy
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Effective Date: January 1, 2026 • AgroYordam AI Global Platform
        </p>
      </div>

      <div className="prose prose-emerald max-w-none text-xs sm:text-sm text-zinc-700 space-y-5 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">1. Introduction & Agricultural Data Sovereignty</h2>
          <p>
            At AgroYordam AI (founded and created by Eraliyev Muhammadjon), we believe that farmers own their data. This Privacy Policy outlines how our global platform collects, processes, and safeguards agricultural information—including soil test parameters, plant imagery, field coordinates, and farm records.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">2. Types of Data We Process</h2>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Agronomic Metrics:</strong> Soil pH, N-P-K concentrations, organic matter percentage, soil moisture, and salinity (EC) data inputted by the user.</li>
            <li><strong>Photographic Imagery:</strong> Plant leaf and canopy photographs submitted to the Crop Doctor for computer vision disease triage. Images are analyzed securely via Google Gemini Vision server-side pipelines and are never sold to third parties.</li>
            <li><strong>Location & Meteorological Queries:</strong> Latitude, longitude, or city names requested to fetch real-time Open-Meteo weather and agricultural frost/heat alerts.</li>
            <li><strong>Local Operational Logs:</strong> Farm field dimensions, planting dates, and harvest records stored securely in your browser's persistent local storage.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">3. Artificial Intelligence Safety & API Protection</h2>
          <p>
            All AI queries to the Gemini API are executed strictly through backend proxy servers (`/api/gemini/*`). No API keys or credentials are ever exposed in client-side bundles. Your raw farm telemetry is processed solely to generate real-time agronomic recommendations.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">4. User Rights & Data Deletion</h2>
          <p>
            Growers may export their entire farm history in JSON format at any time using the Farm Dashboard. You may clear your browser data or request deletion by contacting privacy@agroyordam.ai.
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="border-b border-zinc-200 pb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
          <FileText className="w-4 h-4 text-emerald-600" />
          <span>Terms of Service</span>
        </div>
        <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
          AgroYordam AI Terms of Service
        </h1>
        <p className="text-xs text-zinc-500 mt-1">
          Effective Date: January 1, 2026 • AgroYordam AI Global Platform
        </p>
      </div>

      <div className="prose prose-emerald max-w-none text-xs sm:text-sm text-zinc-700 space-y-5 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">1. Acceptance of Terms</h2>
          <p>
            By accessing or using the AgroYordam AI platform, website, and related services, you agree to be bound by these Terms of Service. AgroYordam AI was created and is led by Eraliyev Muhammadjon with the mission of advancing sustainable agriculture.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">2. Advisory Nature of AI Diagnostics (Critical Notice)</h2>
          <p>
            <strong>NOTICE TO ALL GROWERS:</strong> All outputs, diagnoses, and recommendations provided by the AI Agronomist, Soil Intelligence Suite, and AI Crop Doctor are computational advisory models intended for preliminary triage and decision support.
          </p>
          <ul className="list-disc list-inside space-y-1">
            <li>Computer vision diagnosis is an indicative screening tool, not a definitive laboratory bioassay or molecular assay.</li>
            <li>AgroYordam AI does not guarantee specific harvest tonnages, market crop values, or 100% pathogen eradication.</li>
            <li>Farmers must exercise sound agronomic judgment and verify chemical dosages with certified local extension agents before applying toxic pesticides or heavy mineral amendments.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">3. Environmental Responsibility</h2>
          <p>
            Users agree to apply platform calculations ethically, avoiding excessive chemical runoff into natural waterways, respecting groundwater safety, and observing environmental regulations in their respective jurisdictions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-base font-bold text-zinc-900">4. Contact & Legal Inquiries</h2>
          <p>
            For legal inquiries, contact legal@agroyordam.ai. Founder: Eraliyev Muhammadjon.
          </p>
        </section>
      </div>
    </div>
  );
};
