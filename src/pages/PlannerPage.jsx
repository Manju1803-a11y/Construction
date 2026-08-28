import React, { useState, useEffect } from 'react';
import { 
  Ruler, 
  Layers, 
  Sparkles, 
  FileSpreadsheet, 
  Box, 
  FileCheck2, 
  ArrowLeft, 
  ArrowRight, 
  Bookmark, 
  Printer, 
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useEstimateStore, formatCurrency, formatNumber } from '../store/useEstimateStore';
import { StepPlotDetails } from '../components/planner/StepPlotDetails';
import { StepSpaces } from '../components/planner/StepSpaces';
import { StepMaterials } from '../components/planner/StepMaterials';
import { StepBOQ } from '../components/planner/StepBOQ';
import { Step3DViewer } from '../components/planner/Step3DViewer';
import { StepReport } from '../components/planner/StepReport';

export function PlannerPage({ setRoute, onOpenSavedModal }) {
  const { state, updateState, estimation, saveCurrentProject } = useEstimateStore();
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { id: 1, name: 'Plot & Setup', icon: Ruler, desc: 'Land dimensions & location' },
    { id: 2, name: 'Spaces & Layout', icon: Layers, desc: 'Rooms & carpet area' },
    { id: 3, name: 'Specifications', icon: Sparkles, desc: 'Materials & finishes' },
    { id: 4, name: 'BOQ Breakdown', icon: FileSpreadsheet, desc: 'Itemized quantities' },
    { id: 5, name: '3D Model View', icon: Box, desc: 'Architectural massing' },
    { id: 6, name: 'Summary Report', icon: FileCheck2, desc: 'Print & export schedule' }
  ];

  const handleNext = () => {
    if (currentStep < 6) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (nextStep === 6) {
        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {}
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="space-y-8 pb-32 animate-fadeIn">
      
      {/* Top Stepper Navigation Header */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border border-slate-200 shadow-sm no-print">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {steps.map((step) => {
            const isCompleted = currentStep > step.id;
            const isCurrent = currentStep === step.id;
            const StepIcon = step.icon;

            return (
              <button
                key={step.id}
                onClick={() => {
                  setCurrentStep(step.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`p-3 rounded-2xl text-left transition-all flex items-center space-x-3 border ${
                  isCurrent
                    ? 'bg-blue-600 text-white border-stone-900 shadow-md ring-2 ring-stone-900/20'
                    : isCompleted
                    ? 'bg-blue-50/60 border-blue-200 text-slate-900 hover:bg-blue-50'
                    : 'bg-slate-50/70 border-slate-200 text-gray-500 hover:bg-slate-100/60'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  isCurrent
                    ? 'bg-slate-900 text-amber-200'
                    : isCompleted
                    ? 'bg-amber-200 text-blue-700'
                    : 'bg-slate-100 text-gray-500'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-4 h-4 text-blue-700" /> : step.id}
                </div>
                <div className="overflow-hidden">
                  <span className="text-xs font-extrabold block truncate">{step.name}</span>
                  <span className={`text-[10px] block truncate ${isCurrent ? 'text-amber-200' : 'text-gray-400'}`}>
                    {step.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Step Workspace Component */}
      <div className="min-h-[500px]">
        {currentStep === 1 && (
          <StepPlotDetails 
            state={state} 
            updateState={updateState} 
            estimation={estimation} 
          />
        )}

        {currentStep === 2 && (
          <StepSpaces 
            state={state} 
            updateState={updateState} 
            estimation={estimation} 
          />
        )}

        {currentStep === 3 && (
          <StepMaterials 
            state={state} 
            updateState={updateState} 
            estimation={estimation} 
          />
        )}

        {currentStep === 4 && (
          <StepBOQ 
            state={state} 
            updateState={updateState} 
            estimation={estimation}
            onNavigateStep={setCurrentStep}
          />
        )}

        {currentStep === 5 && (
          <Step3DViewer 
            state={state} 
            estimation={estimation} 
          />
        )}

        {currentStep === 6 && (
          <StepReport 
            state={state} 
            estimation={estimation}
            onOpenSavedModal={onOpenSavedModal}
          />
        )}
      </div>

      {/* Sticky Bottom Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-3.5 px-4 sm:px-8 shadow-2xl no-print">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Active Price Ticker */}
          <div className="flex items-center space-x-4">
            <div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider font-bold block">
                Estimated Construction Cost
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-xl font-black text-slate-900">
                  {formatCurrency(estimation.grandTotalCost)}
                </span>
                <span className="text-xs font-semibold text-gray-500">
                  ({formatCurrency(estimation.costPerSqFt)} / sq.ft)
                </span>
              </div>
            </div>

            <div className="hidden md:block h-8 w-px bg-slate-100" />

            <div className="hidden md:block text-xs text-gray-500">
              <span className="font-bold text-gray-700 block">{formatNumber(estimation.totalBuiltupArea)} sq.ft BUA</span>
              <span>{estimation.city?.name} • {state.tier} tier</span>
            </div>
          </div>

          {/* Stepper Actions Buttons */}
          <div className="flex items-center space-x-2.5 w-full sm:w-auto justify-end">
            {currentStep > 1 && (
              <button
                onClick={handlePrev}
                className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-gray-700 hover:bg-slate-100/60 font-bold text-xs flex items-center space-x-1.5 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
            )}

            <button
              onClick={() => saveCurrentProject(state.projectName)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-gray-700 hover:bg-slate-100/60 font-bold text-xs flex items-center space-x-1.5 transition-colors hidden sm:flex"
              title="Save project"
            >
              <Bookmark className="w-4 h-4 text-blue-800" />
              <span>Save</span>
            </button>

            {currentStep < 6 ? (
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-slate-900 font-bold text-xs shadow-md flex items-center space-x-1.5 transition-all"
              >
                <span>Continue to {steps[currentStep]?.name}</span>
                <ArrowRight className="w-4 h-4 text-amber-200" />
              </button>
            ) : (
              <button
                onClick={() => window.print()}
                className="px-6 py-2.5 rounded-xl bg-blue-600 text-white hover:bg-slate-900 font-bold text-xs shadow-md flex items-center space-x-1.5 transition-all"
              >
                <Printer className="w-4 h-4 text-amber-200" />
                <span>Print Formal Report</span>
              </button>
            )}
          </div>

        </div>
      </div>

    </div>
  );
}