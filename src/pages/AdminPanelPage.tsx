import React, { useState } from 'react';
import {
  Shield,
  Users,
  Activity,
  FileText,
  Sprout,
  Languages,
  CheckCircle,
  AlertTriangle,
  Lock,
  Server,
  Zap,
  RefreshCw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const AdminPanelPage: React.FC = () => {
  const { t, language, languagesList } = useLanguage();

  const [currentRole, setCurrentRole] = useState<'admin' | 'agronomist' | 'farmer'>('admin');
  const [activeTab, setActiveTab] = useState<'stats' | 'users' | 'ai' | 'content' | 'languages'>('stats');

  // Simulated metrics
  const platformStats = {
    totalFarmers: 14820,
    totalSoilTests: 8430,
    cropDoctorScans: 23410,
    avgWaterSavedPercentage: 38,
    serverUptime: '99.98%',
    geminiApiCalls24h: 3412,
    avgResponseLatencyMs: 820,
  };

  const usersList = [
    { id: 'u1', name: 'Alisher Qodirov', email: 'alisher@valleyfarm.uz', role: 'Farmer', region: 'Fergana Valley', lastActive: '10 min ago' },
    { id: 'u2', name: 'Dr. Maria Santos', email: 'maria.s@agriscience.es', role: 'Agronomist', region: 'Andalusia, Spain', lastActive: '1 hour ago' },
    { id: 'u3', name: 'John Miller', email: 'jmiller@midwestcorn.org', role: 'Farmer', region: 'Iowa, USA', lastActive: '3 hours ago' },
    { id: 'u4', name: 'Tariq Mansour', email: 'tariq@nilevalley.eg', role: 'Enterprise Farmer', region: 'Nile Delta, Egypt', lastActive: '5 hours ago' },
    { id: 'u5', name: 'Eraliyev Muhammadjon', email: 'founder@agroyordam.ai', role: 'Founder & SuperAdmin', region: 'Global', lastActive: 'Active now' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header & RBAC role switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Administrator Control Center</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
            {t.nav.admin}
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Role-Based Access Control (RBAC) & Global Infrastructure Health
          </p>
        </div>

        {/* Role Switcher */}
        <div className="flex items-center gap-2 p-1.5 rounded-xl bg-zinc-100 border border-zinc-200 text-xs font-semibold">
          <span className="text-zinc-500 px-2">Access Role:</span>
          {(['admin', 'agronomist', 'farmer'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setCurrentRole(r)}
              className={`px-3 py-1.5 rounded-lg capitalize transition-all cursor-pointer ${
                currentRole === r
                  ? 'bg-emerald-700 text-white shadow-2xs font-bold'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-zinc-200 pb-2 text-xs font-bold">
        {[
          { id: 'stats', label: 'Platform Statistics' },
          { id: 'users', label: 'User Directory' },
          { id: 'ai', label: 'Gemini AI Telemetry' },
          { id: 'languages', label: 'Language Status' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer ${
              activeTab === tab.id
                ? 'bg-emerald-800 text-white'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab: Platform Statistics */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-2xs">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Total Registered Growers
              </span>
              <div className="text-3xl font-black text-zinc-900 mt-1">
                {platformStats.totalFarmers.toLocaleString()}
              </div>
              <span className="text-[11px] text-emerald-600 font-medium">Across 85+ countries</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-2xs">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Soil Chemistry Analyses
              </span>
              <div className="text-3xl font-black text-emerald-700 mt-1">
                {platformStats.totalSoilTests.toLocaleString()}
              </div>
              <span className="text-[11px] text-zinc-500">Certified lab & sensor logs</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-2xs">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Crop Doctor Scans
              </span>
              <div className="text-3xl font-black text-blue-700 mt-1">
                {platformStats.cropDoctorScans.toLocaleString()}
              </div>
              <span className="text-[11px] text-zinc-500">Gemini Vision plant pathology</span>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-2xs">
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider block">
                Irrigation Water Saved
              </span>
              <div className="text-3xl font-black text-amber-600 mt-1">
                {platformStats.avgWaterSavedPercentage}%
              </div>
              <span className="text-[11px] text-zinc-500">Compared to traditional flood</span>
            </div>
          </div>

          {/* Infrastructure Health */}
          <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-zinc-900 uppercase tracking-wider">
              System Infrastructure & Server Telemetry
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                <span className="text-zinc-500 block mb-1">Production Uptime</span>
                <span className="text-xl font-bold text-emerald-700">{platformStats.serverUptime}</span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                <span className="text-zinc-500 block mb-1">AI Response Latency</span>
                <span className="text-xl font-bold text-zinc-900">{platformStats.avgResponseLatencyMs} ms</span>
              </div>
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                <span className="text-zinc-500 block mb-1">Security Standard</span>
                <span className="text-xl font-bold text-emerald-700">AES-256 Server-Only</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab: User Directory */}
      {activeTab === 'users' && (
        <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-zinc-900 uppercase tracking-wider">
              Registered Agricultural Operators
            </h3>
            <span className="text-xs text-zinc-500">5 sample sessions shown</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-zinc-200 rounded-xl overflow-hidden">
              <thead className="bg-zinc-100 text-zinc-700 uppercase text-[10px] font-bold">
                <tr>
                  <th className="p-3">User</th>
                  <th className="p-3">Email</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Region</th>
                  <th className="p-3 text-right">Last Active</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {usersList.map((u) => (
                  <tr key={u.id} className="hover:bg-zinc-50">
                    <td className="p-3 font-bold text-zinc-900">{u.name}</td>
                    <td className="p-3 text-zinc-600">{u.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        {u.role}
                      </span>
                    </td>
                    <td className="p-3 text-zinc-700">{u.region}</td>
                    <td className="p-3 text-right text-zinc-400">{u.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: AI Telemetry */}
      {activeTab === 'ai' && (
        <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-zinc-100 pb-4">
            <div>
              <h3 className="font-bold text-sm text-zinc-900 uppercase tracking-wider">
                Gemini 3.8 Flash Integration Pipeline
              </h3>
              <p className="text-xs text-zinc-500 mt-0.5">
                Endpoints: /api/gemini/agronomist • /api/gemini/crop-doctor • /api/gemini/soil-advice
              </p>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
              <CheckCircle className="w-3.5 h-3.5" />
              <span>Proxy Online</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
              <span className="text-zinc-500">Daily Model Requests</span>
              <div className="text-2xl font-black text-zinc-900">{platformStats.geminiApiCalls24h}</div>
              <span className="text-[10px] text-emerald-700">99.7% successful generation</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
              <span className="text-zinc-500">Security Architecture</span>
              <div className="text-base font-bold text-emerald-800">Server-Side Proxy</div>
              <span className="text-[10px] text-zinc-500">API keys never exposed to browser</span>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-1">
              <span className="text-zinc-500">User-Agent Telemetry Header</span>
              <div className="text-base font-bold text-zinc-900">aistudio-build</div>
              <span className="text-[10px] text-emerald-700">Compliant with @google/genai guidelines</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Languages */}
      {activeTab === 'languages' && (
        <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-zinc-900 uppercase tracking-wider">
            Multilingual Engine Status (8 Global Languages)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {languagesList.map((lang) => (
              <div
                key={lang.code}
                className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <span className="font-bold text-zinc-900 block">{lang.nativeName}</span>
                    <span className="text-[10px] text-zinc-400">{lang.name} ({lang.code})</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  {lang.code === 'ar' ? 'RTL Ready' : 'Active'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
