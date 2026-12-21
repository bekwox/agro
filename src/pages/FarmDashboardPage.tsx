import React, { useState } from 'react';
import {
  LayoutDashboard,
  User,
  Sprout,
  TrendingUp,
  Droplets,
  TestTube,
  Download,
  Plus,
  Trash2,
  BookmarkCheck,
  CheckCircle,
  FileSpreadsheet,
  Award,
  Layers,
  MapPin,
  Calendar,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { storageService, UserProfile } from '../services/storageService';
import { FarmField, HarvestRecord, IrrigationLog, SoilRecord } from '../types';

export const FarmDashboardPage: React.FC = () => {
  const { t, language } = useLanguage();

  const [profile, setProfile] = useState<UserProfile>(() => storageService.getProfile());
  const [fields, setFields] = useState<FarmField[]>(() => storageService.getFields());
  const [soilRecords, setSoilRecords] = useState<SoilRecord[]>(() => storageService.getSoilRecords());
  const [harvestRecords, setHarvestRecords] = useState<HarvestRecord[]>(() => storageService.getHarvestRecords());
  const [irrigationLogs, setIrrigationLogs] = useState<IrrigationLog[]>(() => storageService.getIrrigationLogs());
  const [savedAdvice, setSavedAdvice] = useState(() => storageService.getSavedAdvice());

  // Add field modal state
  const [showAddField, setShowAddField] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');
  const [newFieldCrop, setNewFieldCrop] = useState('Cotton');
  const [newFieldArea, setNewFieldArea] = useState<number>(10);
  const [newFieldSoil, setNewFieldSoil] = useState('Loam');
  const [newFieldTargetYield, setNewFieldTargetYield] = useState<number>(4.5);

  // Add harvest modal state
  const [showAddHarvest, setShowAddHarvest] = useState(false);
  const [harvestCrop, setHarvestCrop] = useState('Cotton');
  const [harvestTotalTon, setHarvestTotalTon] = useState<number>(42);
  const [harvestHa, setHarvestHa] = useState<number>(10);
  const [harvestGrade, setHarvestGrade] = useState<'A' | 'B' | 'C'>('A');

  // Profile Edit
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(profile.name);
  const [editFarm, setEditFarm] = useState(profile.farmName);
  const [editLocation, setEditLocation] = useState(profile.location);
  const [editArea, setEditArea] = useState(profile.totalAreaHa);

  const handleSaveProfile = () => {
    const updated: UserProfile = {
      ...profile,
      name: editName,
      farmName: editFarm,
      location: editLocation,
      totalAreaHa: editArea,
    };
    setProfile(updated);
    storageService.saveProfile(updated);
    setIsEditingProfile(false);
  };

  const handleCreateField = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFieldName.trim()) return;

    const created = storageService.addField({
      name: newFieldName,
      crop: newFieldCrop,
      areaHa: newFieldArea,
      soilType: newFieldSoil,
      plantingDate: new Date().toISOString().split('T')[0],
      targetYieldTonHa: newFieldTargetYield,
      status: 'Vegetative',
    });

    setFields(storageService.getFields());
    setShowAddField(false);
    setNewFieldName('');
  };

  const handleDeleteField = (id: string) => {
    if (confirm('Delete this field from monitoring?')) {
      storageService.deleteField(id);
      setFields(storageService.getFields());
    }
  };

  const handleCreateHarvest = (e: React.FormEvent) => {
    e.preventDefault();
    const yieldPerHa = Number((harvestTotalTon / Math.max(1, harvestHa)).toFixed(2));
    storageService.addHarvestRecord({
      fieldId: 'custom',
      fieldName: `${harvestCrop} Field`,
      crop: harvestCrop,
      harvestDate: new Date().toISOString().split('T')[0],
      yieldTon: harvestTotalTon,
      yieldTonPerHa: yieldPerHa,
      qualityGrade: harvestGrade,
      notes: 'Recorded in Farm Dashboard',
    });

    setHarvestRecords(storageService.getHarvestRecords());
    setShowAddHarvest(false);
  };

  const handleExportJson = () => {
    const jsonStr = storageService.exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `agroyordam_farm_records_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Productivity Index calculation
  const totalAreaRecorded = fields.reduce((acc, f) => acc + f.areaHa, 0);
  const avgSoilPh = (
    soilRecords.reduce((acc, s) => acc + s.ph, 0) / Math.max(1, soilRecords.length)
  ).toFixed(1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Dashboard Header & Profile Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-200 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-2">
            <LayoutDashboard className="w-4 h-4 text-emerald-600" />
            <span>Farm Operations Portal</span>
          </div>
          <h1 className="text-3xl font-black text-zinc-900 tracking-tight">
            {profile.farmName}
          </h1>
          <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
            <User className="w-3.5 h-3.5 text-zinc-400" />
            <span>{profile.name}</span>
            <span>•</span>
            <MapPin className="w-3.5 h-3.5 text-zinc-400" />
            <span>{profile.location}</span>
          </div>
        </div>

        {/* Top actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            className="px-4 py-2 rounded-xl bg-white border border-zinc-300 hover:bg-zinc-50 text-xs font-bold text-zinc-700 transition-colors cursor-pointer"
          >
            {isEditingProfile ? 'Cancel Edit' : 'Edit Farm Profile'}
          </button>

          <button
            onClick={handleExportJson}
            className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4" />
            <span>{t.dashboard.exportData}</span>
          </button>
        </div>
      </div>

      {/* Profile Edit Drawer */}
      {isEditingProfile && (
        <div className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 space-y-4">
          <h3 className="text-xs font-bold uppercase text-zinc-700">Update Farm Details</h3>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div>
              <label className="text-xs font-medium text-zinc-600 block mb-1">Farmer Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600 block mb-1">Farm Name</label>
              <input
                type="text"
                value={editFarm}
                onChange={(e) => setEditFarm(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600 block mb-1">Location</label>
              <input
                type="text"
                value={editLocation}
                onChange={(e) => setEditLocation(e.target.value)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-zinc-600 block mb-1">Total Area (ha)</label>
              <input
                type="number"
                value={editArea}
                onChange={(e) => setEditArea(parseFloat(e.target.value) || 0)}
                className="w-full px-3 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
          </div>
          <button
            onClick={handleSaveProfile}
            className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold cursor-pointer"
          >
            Save Profile Changes
          </button>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.dashboard.activeFields}
            </span>
            <Sprout className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-zinc-900 mt-2">
            {fields.length} <span className="text-xs font-normal text-zinc-500">plots</span>
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Total {totalAreaRecorded.toFixed(1)} ha monitored
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.dashboard.soilIndex}
            </span>
            <TestTube className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-3xl font-black text-emerald-700 mt-2">
            pH {avgSoilPh}
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            {soilRecords.length} recorded soil tests
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.dashboard.waterScore}
            </span>
            <Droplets className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-3xl font-black text-blue-700 mt-2">
            92%
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Drip irrigation water efficiency
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-emerald-100 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              {t.dashboard.yieldEstimate}
            </span>
            <Award className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-black text-zinc-900 mt-2">
            +18%
          </div>
          <div className="text-[11px] text-zinc-500 mt-1">
            Yield advantage vs regional avg
          </div>
        </div>
      </div>

      {/* Fields Management Table */}
      <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-zinc-900">
              {t.dashboard.fieldsTitle}
            </h3>
            <p className="text-xs text-zinc-500">
              Assigned crops, planting dates, and vegetative progress
            </p>
          </div>
          <button
            onClick={() => setShowAddField(true)}
            className="px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.dashboard.addField}</span>
          </button>
        </div>

        {/* Add Field Modal */}
        {showAddField && (
          <form
            onSubmit={handleCreateField}
            className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Field Name</label>
              <input
                type="text"
                required
                value={newFieldName}
                onChange={(e) => setNewFieldName(e.target.value)}
                placeholder="e.g. West Canal Plot"
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Crop</label>
              <select
                value={newFieldCrop}
                onChange={(e) => setNewFieldCrop(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              >
                <option value="Cotton">Cotton</option>
                <option value="Wheat">Winter Wheat</option>
                <option value="Tomatoes">Tomatoes</option>
                <option value="Corn">Corn</option>
                <option value="Potatoes">Potatoes</option>
                <option value="Soybean">Soybean</option>
              </select>
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Area (ha)</label>
              <input
                type="number"
                min="0.1"
                step="0.5"
                value={newFieldArea}
                onChange={(e) => setNewFieldArea(parseFloat(e.target.value) || 1)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Target Yield (t/ha)</label>
              <input
                type="number"
                step="0.1"
                value={newFieldTargetYield}
                onChange={(e) => setNewFieldTargetYield(parseFloat(e.target.value) || 1)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowAddField(false)}
                className="px-3 py-2 rounded-lg bg-zinc-200 text-zinc-700 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-zinc-200 rounded-xl overflow-hidden">
            <thead className="bg-zinc-100 text-zinc-700 uppercase text-[10px] font-bold">
              <tr>
                <th className="p-3">Field Name</th>
                <th className="p-3">Crop</th>
                <th className="p-3">Area (ha)</th>
                <th className="p-3">Soil Type</th>
                <th className="p-3">Planting Date</th>
                <th className="p-3">Target Yield</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {fields.map((f) => (
                <tr key={f.id} className="hover:bg-zinc-50">
                  <td className="p-3 font-bold text-zinc-900">{f.name}</td>
                  <td className="p-3 font-semibold text-emerald-800">{f.crop}</td>
                  <td className="p-3 text-zinc-800">{f.areaHa} ha</td>
                  <td className="p-3 text-zinc-600">{f.soilType}</td>
                  <td className="p-3 text-zinc-500">{f.plantingDate}</td>
                  <td className="p-3 font-semibold text-zinc-800">{f.targetYieldTonHa} t/ha</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      {f.status}
                    </span>
                  </td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDeleteField(f.id)}
                      className="text-zinc-400 hover:text-rose-600 p-1 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Harvest History & Productivity Benchmarks */}
      <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-zinc-900">
              {t.dashboard.harvestLogTitle}
            </h3>
            <p className="text-xs text-zinc-500">
              Historical yield achievements and quality grading
            </p>
          </div>
          <button
            onClick={() => setShowAddHarvest(true)}
            className="px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.dashboard.addHarvest}</span>
          </button>
        </div>

        {/* Add Harvest Form */}
        {showAddHarvest && (
          <form
            onSubmit={handleCreateHarvest}
            className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 grid grid-cols-1 sm:grid-cols-5 gap-3"
          >
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Crop</label>
              <input
                type="text"
                value={harvestCrop}
                onChange={(e) => setHarvestCrop(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Total Yield (tons)</label>
              <input
                type="number"
                step="0.5"
                value={harvestTotalTon}
                onChange={(e) => setHarvestTotalTon(parseFloat(e.target.value) || 1)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Harvested Area (ha)</label>
              <input
                type="number"
                step="0.5"
                value={harvestHa}
                onChange={(e) => setHarvestHa(parseFloat(e.target.value) || 1)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-zinc-700 block mb-1">Quality Grade</label>
              <select
                value={harvestGrade}
                onChange={(e) => setHarvestGrade(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-zinc-300 bg-white"
              >
                <option value="A">Grade A (Premium)</option>
                <option value="B">Grade B (Standard)</option>
                <option value="C">Grade C (Processing)</option>
              </select>
            </div>
            <div className="flex items-end gap-2">
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                Record
              </button>
              <button
                type="button"
                onClick={() => setShowAddHarvest(false)}
                className="px-3 py-2 rounded-lg bg-zinc-200 text-zinc-700 text-xs cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border border-zinc-200 rounded-xl overflow-hidden">
            <thead className="bg-zinc-100 text-zinc-700 uppercase text-[10px] font-bold">
              <tr>
                <th className="p-3">Field / Batch</th>
                <th className="p-3">Crop</th>
                <th className="p-3">Date</th>
                <th className="p-3">Total Yield</th>
                <th className="p-3">Yield Rate (t/ha)</th>
                <th className="p-3">Grade</th>
                <th className="p-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {harvestRecords.map((h) => (
                <tr key={h.id} className="hover:bg-zinc-50">
                  <td className="p-3 font-bold text-zinc-900">{h.fieldName}</td>
                  <td className="p-3 text-emerald-800 font-semibold">{h.crop}</td>
                  <td className="p-3 text-zinc-500">{h.harvestDate}</td>
                  <td className="p-3 font-bold text-zinc-900">{h.yieldTon} tons</td>
                  <td className="p-3 font-bold text-emerald-700">{h.yieldTonPerHa} t/ha</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-100 text-amber-800">
                      Grade {h.qualityGrade}
                    </span>
                  </td>
                  <td className="p-3 text-zinc-500">{h.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Saved AI Recommendations Archive */}
      {savedAdvice.length > 0 && (
        <div className="p-6 rounded-2xl bg-white border border-emerald-100 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="font-extrabold text-lg text-zinc-900">
              {t.dashboard.savedAdviceTitle} ({savedAdvice.length})
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {savedAdvice.map((adv) => (
              <div
                key={adv.id}
                className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900 text-sm truncate max-w-[200px]">
                    {adv.title}
                  </span>
                  <span className="text-[10px] text-zinc-400">{adv.date}</span>
                </div>
                <div className="p-3 bg-white rounded-lg border border-zinc-200/60 max-h-36 overflow-y-auto whitespace-pre-line text-zinc-700">
                  {adv.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
