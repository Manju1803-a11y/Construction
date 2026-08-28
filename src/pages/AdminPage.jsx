import React, { useState } from 'react';
import { 
  Sliders, 
  RotateCcw, 
  Save, 
  ShieldCheck, 
  MapPin, 
  Layers, 
  Check, 
  Download, 
  Upload,
  Info
} from 'lucide-react';
import { MATERIAL_CATEGORIES } from '../data/materials';
import { CITIES } from '../data/cities';
import { formatCurrency } from '../store/useEstimateStore';

export function AdminPage() {
  const [rates, setRates] = useState(() => {
    const map = {};
    MATERIAL_CATEGORIES.forEach(c => {
      c.options.forEach(o => {
        map[o.id] = o.unitRate;
      });
    });
    return map;
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleRateChange = (optId, value) => {
    setRates(prev => ({ ...prev, [optId]: Number(value) || 0 }));
  };

  const handleSaveAll = () => {
    // In production this persists to admin override state
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleResetDefaults = () => {
    const map = {};
    MATERIAL_CATEGORIES.forEach(c => {
      c.options.forEach(o => {
        map[o.id] = o.unitRate;
      });
    });
    setRates(map);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-7xl mx-auto pb-16">
      
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700">
              <Sliders className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">Material Price Master & Benchmarks</h1>
              <p className="text-xs text-gray-500">Live baseline material costs, labor indexes, and city multipliers</p>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            onClick={handleResetDefaults}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-gray-700 hover:bg-slate-100/60 text-xs font-bold transition-colors"
          >
            Reset IS Benchmarks
          </button>
          <button
            onClick={handleSaveAll}
            className="px-5 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-slate-900 text-xs font-bold shadow-md flex items-center space-x-1.5 transition-all"
          >
            {savedSuccess ? <Check className="w-4 h-4 text-amber-200" /> : <Save className="w-4 h-4 text-amber-200" />}
            <span>{savedSuccess ? 'Saved Rates!' : 'Save Rate Overrides'}</span>
          </button>
        </div>
      </div>

      {/* Materials Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-blue-800" />
          <span>Base Material Procurement Rates</span>
        </h3>

        <div className="space-y-6">
          {MATERIAL_CATEGORIES.map(cat => (
            <div key={cat.id} className="space-y-3">
              <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                <span className="text-xs font-extrabold text-slate-900">{cat.name} ({cat.unit})</span>
                <span className="text-[11px] text-gray-400">{cat.options.length} options</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {cat.options.map(opt => (
                  <div key={opt.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-gray-500">{opt.tier}</span>
                      <span className="text-[10px] text-blue-800 font-semibold">{opt.grade || ''}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-900 truncate">{opt.name}</p>
                    <div className="pt-1">
                      <input
                        type="number"
                        value={rates[opt.id] ?? opt.unitRate}
                        onChange={(e) => handleRateChange(opt.id, e.target.value)}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-900 focus:outline-none focus:ring-1 focus:ring-stone-900 bg-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* City Multipliers Index Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-base font-extrabold text-slate-900 flex items-center space-x-2">
          <MapPin className="w-5 h-5 text-blue-800" />
          <span>Regional City Cost Multiplier Index</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/60 text-gray-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-4">City / Region</th>
                <th className="py-2.5 px-4">Zone</th>
                <th className="py-2.5 px-4">State</th>
                <th className="py-2.5 px-4 text-right">Cost Multiplier</th>
                <th className="py-2.5 px-4">Pricing Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {CITIES.map(c => (
                <tr key={c.id} className="hover:bg-slate-50/50">
                  <td className="py-2.5 px-4 font-bold text-slate-900">{c.name}</td>
                  <td className="py-2.5 px-4 text-gray-500">{c.zone}</td>
                  <td className="py-2.5 px-4 text-gray-600">{c.state}</td>
                  <td className="py-2.5 px-4 text-right font-extrabold text-blue-700">{c.multiplier.toFixed(2)}x</td>
                  <td className="py-2.5 px-4 text-gray-500 text-[11px]">{c.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}