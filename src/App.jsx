import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SavedEstimatesModal } from './components/common/SavedEstimatesModal';
import { AIChatbot } from './components/common/AIChatbot';
import { LandingPage } from './pages/LandingPage';
import { PlannerPage } from './pages/PlannerPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { SettingsPage } from './pages/SettingsPage';
import { ReportPage } from './pages/ReportPage';
import { PricingPage } from './pages/PricingPage';
import { AdminLeadsPage } from './pages/AdminLeadsPage';
import { AuthPage } from './pages/AuthPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useEstimateStore } from './store/useEstimateStore';

export function App() {
  const [currentRoute, setRoute] = useState('home'); // home, planner, dashboard, admin, settings, report
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [forceAuthScreen, setForceAuthScreen] = useState(false);
  const { loadProject, currentUser } = useEstimateStore();

  const handleSelectSavedProject = (id) => {
    if (loadProject(id)) {
      setRoute('planner');
    }
  };

  // Scroll to top on route switch
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute, forceAuthScreen]);

  // If user is not logged in, or explicitly requested auth screen, render Auth gateway
  if (!currentUser || forceAuthScreen) {
    return (
      <AuthPage 
        onAuthSuccess={() => {
          setForceAuthScreen(false);
          setRoute('home');
        }} 
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar 
        currentRoute={currentRoute} 
        setRoute={setRoute} 
        onOpenSavedModal={() => setIsSavedModalOpen(true)}
        onOpenAuthModal={() => setForceAuthScreen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {currentRoute === 'home' && <LandingPage setRoute={setRoute} />}
        {currentRoute === 'planner' && <PlannerPage setRoute={setRoute} onOpenSavedModal={() => setIsSavedModalOpen(true)} />}
        {currentRoute === 'dashboard' && <DashboardPage setRoute={setRoute} />}
        {currentRoute === 'admin' && <AdminPage setRoute={setRoute} />}
        {currentRoute === 'settings' && <SettingsPage setRoute={setRoute} />}
        {currentRoute === 'report' && <ReportPage setRoute={setRoute} onOpenSavedModal={() => setIsSavedModalOpen(true)} />}
        {currentRoute === 'pricing' && <PricingPage setRoute={setRoute} />}
        {currentRoute === 'leads' && <AdminLeadsPage setRoute={setRoute} />}
        {!['home', 'planner', 'dashboard', 'admin', 'settings', 'report', 'pricing', 'leads'].includes(currentRoute) && (
          <NotFoundPage setRoute={setRoute} />
        )}
      </main>

      {/* Footer */}
      <Footer setRoute={setRoute} />

      {/* AI Construction & Cost Chatbot Assistant */}
      <AIChatbot onNavigateRoute={setRoute} />

      {/* Saved Estimations Modal */}
      <SavedEstimatesModal
        isOpen={isSavedModalOpen}
        onClose={() => setIsSavedModalOpen(false)}
        onSelectProject={handleSelectSavedProject}
      />

    </div>
  );
}

export default App;