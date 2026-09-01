import React, { useState } from 'react';
import { 
  Check, 
  Sparkles, 
  ShieldCheck, 
  Building2, 
  Zap, 
  Crown, 
  ArrowRight, 
  HelpCircle,
  Clock,
  Layers,
  FileSpreadsheet,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { useEstimateStore, formatCurrency } from '../store/useEstimateStore';

export function PricingPage({ setRoute, isMandatoryGate = false }) {
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' or 'yearly'
  const { subscription, updateSubscription, currentUser } = useEstimateStore();
  const [subscribedModal, setSubscribedModal] = useState(false);
  const [selectedPlanName, setSelectedPlanName] = useState('');

  const handleSelectPlan = (planId, planName) => {
    updateSubscription(planId, billingCycle);
    setSelectedPlanName(planName);
    setSubscribedModal(true);
  };

  const plans = [
    {
      id: 'free',
      name: 'Starter / Homeowner',
      badge: 'Free Forever',
      desc: 'Ideal for individual plot owners estimating their first dream residence.',
      priceMonthly: 0,
      priceYearly: 0,
      buttonText: 'Select Starter (Free)',
      popular: false,
      features: [
        '1 Active Construction Project',
        'Standard IS 456 & IS 1786 BOQ Takeoff',
        'Interactive 3D & Top Plan View Model',
        '6-Phase Construction Timelapse',
        'Standard PDF Summary Download',
        'Regional City Cost Multipliers'
      ],
      omits: [
        'Excel / CSV Detailed BOQ Export',
        'Custom Architecture Firm Logo on Reports',
        'Unlimited Saved Estimations',
        'Customer Lead Management Portal'
      ]
    },
    {
      id: 'pro',
      name: 'Professional QS & Architect',
      badge: 'Most Popular',
      desc: 'For architects, structural engineers, and independent quantity surveyors.',
      priceMonthly: 1499,
      priceYearly: 1199, // ~₹14,390/yr (Save 20%)
      buttonText: 'Select Professional Plan',
      popular: true,
      features: [
        'Unlimited Simultaneous Saved Projects',
        'Unwatermarked White-Label PDF Reports',
        'Upload Custom Architecture Firm Logo',
        'Excel & CSV Detailed BOQ Itemized Export',
        'Real-Time AI Construction Assistant (Unlimited)',
        'Full Stage-Wise Cashflow & Contractor Milestone Schedule',
        'Live Regional Material Price Overrides & Admin Rules',
        'Priority Email & WhatsApp Technical Support'
      ],
      omits: [
        'Multi-User Team Sub-Accounts'
      ]
    },
    {
      id: 'enterprise',
      name: 'Enterprise Contractor Suite',
      badge: 'For Builders & Teams',
      desc: 'For civil contracting firms, residential developers, and construction companies.',
      priceMonthly: 3999,
      priceYearly: 3199, // ~₹38,390/yr
      buttonText: 'Select Enterprise Suite',
      popular: false,
      features: [
        'Everything in Professional Plan',
        'Multi-User Contractor Team Workspace (5 Seats)',
        'Direct Customer Lead & Requirement Inquiries Inbox',
        'Client Tendering & Quote Submission Portal',
        'Custom Material Rate Libraries for Turnkey Contractors',
        'NBC 2016 Permissible Coverage & FAR Audit Reports',
        'Dedicated Quantity Surveyor & Structural Engineer Consultation',
        'Custom Domain & API Integration Available'
      ],
      omits: []
    }
  ];

  return (
    <div className="space-y-10 animate-fadeIn pb-16 text-left">
      
      {/* Onboarding Notice for New Logins */}
      {isMandatoryGate && (
        <div className="max-w-3xl mx-auto p-4 bg-blue-50 border-2 border-blue-300 rounded-3xl flex items-center space-x-3 text-xs shadow-sm">
          <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <Crown className="w-4 h-4" />
          </div>
          <div>
            <span className="font-extrabold text-blue-950 block text-xs">
              Welcome, {currentUser?.name || 'Builder'}! Please choose your subscription plan to continue.
            </span>
            <span className="text-[11px] text-blue-800 font-medium">
              You can start with the <strong>Starter (Free)</strong> plan or upgrade anytime to unlock unwatermarked PDF exports and unlimited BOQ tools.
            </span>
          </div>
        </div>
      )}

      {/* Pricing Header */}
      <div className="max-w-3xl mx-auto text-center space-y-4 pt-2">
        <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-black uppercase tracking-wider border border-blue-200">
          Buildiqo.ai Subscription Plans
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Select a plan to access the full construction platform.
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
          Choose a plan tailored for homeowners, architectural design practices, or turnkey civil contracting teams.
        </p>

        {/* Monthly / Yearly Toggle */}
        <div className="pt-3 flex items-center justify-center space-x-4">
          <div className="bg-slate-100 p-1 rounded-2xl border border-slate-200 inline-flex items-center space-x-1 shadow-inner">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all flex items-center space-x-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Yearly Billing</span>
              <span className="px-1.5 py-0.5 rounded-md bg-amber-400 text-slate-950 text-[9px] font-black uppercase">
                Save 20%
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-7xl mx-auto">
        {plans.map((plan) => {
          const isCurrent = subscription?.planId === plan.id;
          const displayPrice = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;

          return (
            <div
              key={plan.id}
              className={`rounded-3xl p-8 bg-white border-2 flex flex-col justify-between transition-all relative ${
                plan.popular
                  ? 'border-blue-600 shadow-xl ring-4 ring-blue-600/10 scale-100 md:-translate-y-2'
                  : 'border-slate-200 shadow-sm hover:border-slate-300'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[11px] font-black uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center space-x-1">
                  <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                  <span>Recommended for Firms</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 inline-block mb-3">
                    {plan.badge}
                  </span>
                  <h3 className="text-xl font-black text-slate-900">{plan.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 min-h-[34px] leading-relaxed">{plan.desc}</p>
                </div>

                {/* Price Display */}
                <div className="pt-2 border-t border-slate-100">
                  <div className="flex items-baseline space-x-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-slate-900">
                      {plan.priceMonthly === 0 ? '₹0' : formatCurrency(displayPrice)}
                    </span>
                    <span className="text-xs text-slate-500 font-semibold">
                      {plan.priceMonthly === 0 ? 'forever' : '/ month'}
                    </span>
                  </div>
                  {billingCycle === 'yearly' && plan.priceMonthly > 0 && (
                    <span className="text-[10px] text-green-700 font-extrabold mt-1 block">
                      Billed annually at {formatCurrency(plan.priceYearly * 12)} / year
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handleSelectPlan(plan.id, plan.name)}
                  className={`w-full py-3.5 rounded-2xl font-extrabold text-xs transition-all flex items-center justify-center space-x-2 shadow-sm ${
                    plan.popular
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'
                      : plan.id === 'free'
                      ? 'bg-slate-900 hover:bg-slate-800 text-white'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>{plan.buttonText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Feature Checklist */}
                <div className="space-y-3 pt-4 border-t border-slate-100 text-xs">
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider block">
                    What's included:
                  </span>
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5">
                      <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{feat}</span>
                    </div>
                  ))}
                  {plan.omits.map((omit, oIdx) => (
                    <div key={oIdx} className="flex items-start space-x-2.5 opacity-40">
                      <span className="w-4 h-4 text-slate-400 shrink-0 text-center font-bold">✕</span>
                      <span className="text-slate-500">{omit}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Subscription Success Modal -> Grants Full App Access */}
      {subscribedModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full border border-slate-200 shadow-2xl text-center space-y-4 animate-fadeIn">
            <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-slate-900">Subscription Confirmed!</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Your account has been activated with the <strong>{selectedPlanName}</strong> on the <strong>{billingCycle}</strong> plan. All planning tools are now unlocked.
            </p>
            <div className="pt-2">
              <button
                onClick={() => { setSubscribedModal(false); setRoute('planner'); }}
                className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs shadow-md flex items-center justify-center space-x-2"
              >
                <span>Open Cost Planner & 3D Workspace</span>
                <ArrowRight className="w-4 h-4 text-blue-200" />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}