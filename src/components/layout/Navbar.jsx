import React, { useState } from 'react';
import { 
  Calculator, 
  FolderKanban, 
  Sliders, 
  Settings, 
  PlusCircle, 
  Bookmark, 
  Menu, 
  X,
  Building2,
  HardHat,
  Crown,
  Inbox,
  User,
  LogOut,
  ChevronDown
} from 'lucide-react';
import { useEstimateStore, formatCurrency } from '../../store/useEstimateStore';

export function Navbar({ currentRoute, setRoute, onOpenSavedModal, onOpenAuthModal }) {
  const { savedProjects, estimation, resetToNewProject, currentUser, logout } = useEstimateStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const handleStartNew = () => {
    resetToNewProject();
    setRoute('planner');
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    setMobileMenuOpen(false);
    if (onOpenAuthModal) onOpenAuthModal();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div 
            onClick={() => setRoute('home')}
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-sm group-hover:bg-blue-700 transition-all">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-lg tracking-tight text-slate-900">Buildiqo<span className="text-blue-600">.ai</span></span>
                <span className="text-[10px] uppercase font-black tracking-wider px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">QS Engine</span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">Civil Construction Planning & BOQ</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setRoute('home')}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all ${
                currentRoute === 'home' 
                  ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setRoute('planner')}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-1.5 ${
                currentRoute === 'planner' 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Cost Planner</span>
            </button>
            <button
              onClick={() => setRoute('dashboard')}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-1.5 ${
                currentRoute === 'dashboard' 
                  ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>Saved Projects</span>
              {savedProjects.length > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full text-[11px] font-black bg-blue-200 text-blue-900">
                  {savedProjects.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setRoute('pricing')}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-1.5 ${
                currentRoute === 'pricing' 
                  ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Crown className="w-4 h-4 text-blue-600" />
              <span>Pricing</span>
            </button>
            <button
              onClick={() => setRoute('admin')}
              className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-1.5 ${
                currentRoute === 'admin' 
                  ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Rates</span>
            </button>
            {currentUser?.isAdmin && (
              <button
                onClick={() => setRoute('leads')}
                className={`px-3.5 py-2 rounded-xl text-sm font-bold transition-all flex items-center space-x-1.5 ${
                  currentRoute === 'leads' 
                    ? 'bg-amber-400 text-slate-950 font-black shadow-sm' 
                    : 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                }`}
              >
                <Inbox className="w-4 h-4" />
                <span>Customer Leads</span>
              </button>
            )}
            <button
              onClick={() => setRoute('settings')}
              className={`px-3 py-2 rounded-xl text-sm font-bold transition-all ${
                currentRoute === 'settings' 
                  ? 'bg-blue-50 text-blue-700 font-extrabold shadow-xs' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
              title="Settings"
            >
              <Settings className="w-4 h-4" />
            </button>
          </nav>

          {/* Right Action buttons */}
          <div className="hidden sm:flex items-center space-x-2.5">
            {currentRoute === 'planner' && (
              <div className="text-right mr-2 hidden lg:block">
                <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-bold">Active Estimate</span>
                <span className="text-sm font-black text-blue-600">{formatCurrency(estimation.grandTotalCost)}</span>
              </div>
            )}
            
            <button
              onClick={onOpenSavedModal}
              className="px-3.5 py-2 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 flex items-center space-x-1.5 transition-colors shadow-2xs"
            >
              <Bookmark className="w-3.5 h-3.5 text-blue-600" />
              <span>Saved ({savedProjects.length})</span>
            </button>
            
            <button
              onClick={handleStartNew}
              className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-blue-600 text-white hover:bg-blue-700 shadow-sm flex items-center space-x-1.5 transition-all hover:shadow"
            >
              <PlusCircle className="w-4 h-4 text-blue-200" />
              <span>New Estimate</span>
            </button>

            {/* User Profile Dropdown */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center space-x-2 pl-2 pr-2.5 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors shadow-2xs"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                    {currentUser.avatar || 'U'}
                  </div>
                  <div className="text-left hidden lg:block">
                    <span className="text-xs font-extrabold text-slate-900 block leading-tight truncate max-w-[110px]">
                      {currentUser.name}
                    </span>
                    <span className="text-[10px] text-slate-500 block leading-tight">
                      {currentUser.role ? currentUser.role.split(' / ')[0] : 'Member'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-xl py-2 z-50 animate-fadeIn">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <span className="text-xs font-bold text-slate-900 block truncate">{currentUser.name}</span>
                      <span className="text-[11px] text-slate-500 block truncate">{currentUser.email}</span>
                      <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 mt-1 inline-block">
                        {currentUser.role}
                      </span>
                    </div>

                    {currentUser.isAdmin && (
                      <button
                        onClick={() => { setRoute('leads'); setUserDropdownOpen(false); }}
                        className="w-full px-4 py-2.5 text-left text-xs font-black text-amber-950 bg-amber-100/80 hover:bg-amber-200 flex items-center space-x-2 border-b border-amber-300"
                      >
                        <Inbox className="w-4 h-4 text-amber-700" />
                        <span>Customer Leads Inbox</span>
                      </button>
                    )}

                    <button
                      onClick={() => { setRoute('dashboard'); setUserDropdownOpen(false); }}
                      className="w-full px-4 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
                    >
                      <FolderKanban className="w-4 h-4 text-slate-500" />
                      <span>My Estimations</span>
                    </button>

                    <button
                      onClick={() => { setRoute('settings'); setUserDropdownOpen(false); }}
                      className="w-full px-4 py-2 text-left text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
                    >
                      <Settings className="w-4 h-4 text-slate-500" />
                      <span>Account Settings</span>
                    </button>

                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left text-xs font-bold text-red-600 hover:bg-red-50 flex items-center space-x-2"
                      >
                        <LogOut className="w-4 h-4 text-red-500" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
              >
                Sign In
              </button>
            )}

          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-2">
          {currentUser && (
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                  {currentUser.avatar || 'U'}
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-900 block">{currentUser.name}</span>
                  <span className="text-[10px] text-slate-500 block">{currentUser.role}</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-xs font-bold text-red-600 px-2 py-1 bg-red-50 rounded-lg"
              >
                Sign Out
              </button>
            </div>
          )}

          <button
            onClick={() => { setRoute('home'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100"
          >
            Overview
          </button>
          <button
            onClick={() => { setRoute('planner'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold bg-blue-600 text-white flex items-center space-x-2"
          >
            <Calculator className="w-4 h-4" />
            <span>Cost Planner</span>
          </button>
          <button
            onClick={() => { setRoute('dashboard'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100 flex items-center justify-between"
          >
            <span className="flex items-center space-x-2">
              <FolderKanban className="w-4 h-4" />
              <span>Saved Projects</span>
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-black bg-blue-100 text-blue-900">{savedProjects.length}</span>
          </button>
          <button
            onClick={() => { setRoute('pricing'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100 flex items-center space-x-2"
          >
            <Crown className="w-4 h-4 text-blue-600" />
            <span>Pricing & Plans</span>
          </button>
          {currentUser?.isAdmin && (
            <button
              onClick={() => { setRoute('leads'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl text-sm font-black bg-amber-200 text-amber-950 flex items-center space-x-2"
            >
              <Inbox className="w-4 h-4 text-amber-800" />
              <span>Customer Leads Inbox</span>
            </button>
          )}
          <button
            onClick={() => { setRoute('admin'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100 flex items-center space-x-2"
          >
            <Sliders className="w-4 h-4" />
            <span>Rates & Benchmarks</span>
          </button>
          <button
            onClick={() => { setRoute('settings'); setMobileMenuOpen(false); }}
            className="w-full text-left px-3 py-2 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100 flex items-center space-x-2"
          >
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </button>
          <div className="pt-2 border-t border-slate-200 flex space-x-2">
            <button
              onClick={handleStartNew}
              className="flex-1 py-2.5 rounded-xl text-xs font-black bg-blue-600 text-white text-center"
            >
              Start New Estimate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}