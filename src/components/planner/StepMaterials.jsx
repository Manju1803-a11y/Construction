import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  ShieldCheck, 
  Award, 
  Check, 
  HelpCircle,
  SlidersHorizontal,
  RotateCcw
} from 'lucide-react';
import { MATERIAL_CATEGORIES, TIER_BENCHMARKS } from '../../data/materials';
import { formatCurrency, formatNumber } from '../../store/useEstimateStore';

export function StepMaterials({ state, updateState, estimation }) {
  const [openCategories, setOpenCategories] = useState({
    steel: true,
    cement: true,
    flooring: true,
    bathroom: true
  });

  const toggleCategory = (catId) => {
    setOpenCategories(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const handleSelectMaterial = (categoryId, optionId) => {
    const custom = { ...(state.customMaterials || {}), [categoryId]: optionId };
    updateState({ customMaterials: custom });
  };

  const handleResetToTier = () => {
    updateState({ customMaterials: {} });
  };

  const hasCustomSelections = Object.keys(state.customMaterials || {}).length > 0;

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">Step 3: Materials & Specifications</h2>
            <p className="text-xs text-gray-500 mt-1">
              Select brands, grades, finishes, and warranties. Customize individual materials or apply package presets.
            </p>
          </div>

          {hasCustomSelections && (
            <button
              onClick={handleResetToTier}
              className="px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100/60 hover:bg-slate-100 text-slate-900 flex items-center space-x-1.5 transition-colors shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 text-blue-800" />
              <span>Reset to {TIER_BENCHMARKS[state.tier]?.name || 'Standard'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Package Benchmark Cards Switcher */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {Object.entries(TIER_BENCHMARKS).map(([tierKey, tierInfo]) => {
          const isSelected = state.tier === tierKey && !hasCustomSelections;
          return (
            <button
              key={tierKey}
              onClick={() => {
                updateState({ tier: tierKey, customMaterials: {} });
              }}
              className={`p-4 rounded-2xl border text-left transition-all relative flex flex-col justify-between ${
                isSelected
                  ? 'border-stone-900 bg-blue-50/60 shadow-md ring-2 ring-stone-900/20'
                  : 'border-slate-200 hover:border-blue-200 bg-white hover:bg-slate-50'
              }`}
            >
              <div>
                <span className="text-[9px] uppercase font-extrabold px-1.5 py-0.5 rounded bg-slate-100 text-gray-700 inline-block mb-1">
                  {tierInfo.badge}
                </span>
                <h4 className="text-xs font-extrabold text-slate-900">{tierInfo.name}</h4>
                <div className="text-slate-900 font-extrabold text-sm mt-1">
                  {formatCurrency(tierInfo.ratePerSqFt)} <span className="text-[10px] text-gray-500 font-normal">/ sq.ft</span>
                </div>
              </div>
              
              <p className="text-[10px] text-gray-500 mt-2 line-clamp-2">{tierInfo.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Category-by-Category Specifications Accordion */}
      <div className="space-y-4">
        {MATERIAL_CATEGORIES.map((cat) => {
          const isOpen = !!openCategories[cat.id];
          const selectedOption = estimation.selectedMaterials[cat.id] || cat.options[0];

          return (
            <div 
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden transition-all"
            >
              {/* Category Bar Header */}
              <div 
                onClick={() => toggleCategory(cat.id)}
                className="p-4.5 sm:p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/70 transition-colors"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-xs">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="text-sm font-extrabold text-slate-900">{cat.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-50/60 text-blue-700 border border-blue-200 font-semibold">
                        {selectedOption?.name}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">{cat.description}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 shrink-0">
                  <span className="text-xs font-bold text-slate-900 hidden sm:block">
                    {formatCurrency(selectedOption?.unitRate || 0)} {cat.unit}
                  </span>
                  <div className="w-6 h-6 rounded-lg bg-slate-100/60 flex items-center justify-center text-gray-600">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Options Grid when Expanded */}
              {isOpen && (
                <div className="p-4 sm:p-6 bg-slate-50/40 border-t border-slate-200">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {cat.options.map((opt) => {
                      const isOptionSelected = selectedOption?.id === opt.id;
                      return (
                        <div
                          key={opt.id}
                          onClick={() => handleSelectMaterial(cat.id, opt.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex flex-col justify-between ${
                            isOptionSelected
                              ? 'border-stone-900 bg-white shadow-md ring-2 ring-stone-900/15'
                              : 'border-slate-200 hover:border-blue-400 bg-white/70 hover:bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-slate-100 text-gray-700">
                                {opt.tier}
                              </span>
                              {isOptionSelected && (
                                <span className="text-[10px] font-extrabold text-blue-700 flex items-center space-x-1">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-800" />
                                  <span>Active</span>
                                </span>
                              )}
                            </div>

                            <h4 className="text-xs font-extrabold text-slate-900">{opt.name}</h4>
                            <div className="text-sm font-extrabold text-slate-900 mt-1">
                              {formatCurrency(opt.unitRate)} <span className="text-[10px] text-gray-500 font-normal">{cat.unit}</span>
                            </div>
                            
                            {opt.grade && (
                              <p className="text-[10px] text-blue-800 font-semibold mt-1">Grade: {opt.grade}</p>
                            )}
                            <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">{opt.desc}</p>
                          </div>

                          {opt.warranty && (
                            <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center space-x-1 text-[10px] text-blue-800 font-bold">
                              <Award className="w-3 h-3 text-blue-700 shrink-0" />
                              <span>{opt.warranty}</span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>
          );
        })}
      </div>

    </div>
  );
}