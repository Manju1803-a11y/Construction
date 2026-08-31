import React, { useState } from 'react';
import { 
  HardHat, 
  Building2, 
  ShieldCheck, 
  Lock, 
  Mail, 
  Phone, 
  User, 
  ArrowRight, 
  Eye, 
  EyeOff, 
  CheckCircle2, 
  Sparkles, 
  Compass, 
  Ruler, 
  Layers, 
  Award,
  Check,
  AlertCircle
} from 'lucide-react';
import { useEstimateStore } from '../store/useEstimateStore';

export function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Login fields
  const [loginIdentifier, setLoginIdentifier] = useState('rahul.architect@buildiqo.ai');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regRole, setRegRole] = useState('Homeowner / Individual Builder');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const { login, register, loginAsGuest } = useEstimateStore();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!loginIdentifier.trim() || !loginPassword.trim()) {
      setErrorMsg('Please enter both your email/phone and password.');
      return;
    }

    const res = login(loginIdentifier.trim(), loginPassword.trim());
    if (res.success) {
      if (onAuthSuccess) onAuthSuccess(res.user);
    } else {
      setErrorMsg(res.error || 'Authentication failed. Please check your credentials.');
    }
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setErrorMsg('Please fill in all mandatory registration fields.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Passwords do not match. Please re-enter your password.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (!agreeTerms) {
      setErrorMsg('Please agree to the Terms of Service & Privacy Policy.');
      return;
    }

    const res = register({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim() || '+91 98765 00000',
      role: regRole,
      password: regPassword.trim()
    });

    if (res.success) {
      if (onAuthSuccess) onAuthSuccess(res.user);
    } else {
      setErrorMsg(res.error || 'Registration failed. Please try again.');
    }
  };

  const handleQuickDemo = (roleType) => {
    setErrorMsg('');
    if (roleType === 'architect') {
      setLoginIdentifier('rahul.architect@buildiqo.ai');
      setLoginPassword('password123');
      const res = login('rahul.architect@buildiqo.ai', 'password123');
      if (res.success && onAuthSuccess) onAuthSuccess(res.user);
    } else {
      setLoginIdentifier('priya.patel@gmail.com');
      setLoginPassword('password123');
      const res = login('priya.patel@gmail.com', 'password123');
      if (res.success && onAuthSuccess) onAuthSuccess(res.user);
    }
  };

  const handleGuestEntry = () => {
    const res = loginAsGuest();
    if (res.success && onAuthSuccess) onAuthSuccess(res.user);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative selection:bg-blue-600 selection:text-gray-950">
      
      {/* Background CAD Blueprint Grid */}
      <div className="absolute inset-0 bg-blueprint-grid bg-grid-sm pointer-events-none opacity-60" />

      <div className="relative max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Brand Story & Engineering Highlights (5 cols) */}
        <div className="lg:col-span-5 space-y-6 text-left">
          
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center text-white shadow-md border border-gray-800">
              <HardHat className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-black text-2xl tracking-tight text-gray-900">Buildiqo<span className="text-blue-600">.ai</span></span>
                <span className="text-[10px] uppercase font-black tracking-wider px-2 py-0.5 rounded bg-blue-50 text-blue-900 border border-blue-200">QS Engine</span>
              </div>
              <p className="text-xs text-gray-500 font-semibold">Civil Construction Planning & BOQ Platform</p>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl font-black text-gray-950 leading-tight tracking-tight">
              Engineering clarity for your residential construction.
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Log in to calculate exact IS 456 quantities of steel rebar, structural cement, trade labor, interactive 3D construction timelapse, and formal tender BOQ.
            </p>
          </div>

          {/* Key Value Checklist */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center space-x-2.5 text-xs text-gray-700 font-bold">
              <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Deterministic IS 456 & IS 1786 Quantity Takeoff</span>
            </div>
            <div className="flex items-center space-x-2.5 text-xs text-gray-700 font-bold">
              <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Interactive 3D 6-Phase Construction Model</span>
            </div>
            <div className="flex items-center space-x-2.5 text-xs text-gray-700 font-bold">
              <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Real-Time Regional Material Procurement Rates</span>
            </div>
            <div className="flex items-center space-x-2.5 text-xs text-gray-700 font-bold">
              <div className="w-5 h-5 rounded-md bg-blue-50 text-blue-800 flex items-center justify-center shrink-0 border border-blue-200">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Milestone Cashflow Disbursement Schedule</span>
            </div>
          </div>

          {/* Trust Stat Strip */}
          <div className="p-4 rounded-2xl bg-white border border-gray-200 shadow-sm flex items-center justify-between text-xs">
            <div>
              <span className="font-black text-gray-950 text-sm block">12,400+</span>
              <span className="text-[10px] text-gray-500 font-semibold">Homes Estimated</span>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <span className="font-black text-blue-600 text-sm block">₹450 Cr+</span>
              <span className="text-[10px] text-gray-500 font-semibold">Tender Volume</span>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <span className="font-black text-green-700 text-sm block">±3.5%</span>
              <span className="text-[10px] text-gray-500 font-semibold">Tender Accuracy</span>
            </div>
          </div>

        </div>

        {/* Right Side: Auth Card (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xl space-y-6">
          
          {/* Auth Mode Toggle Tabs */}
          <div className="grid grid-cols-2 p-1 bg-gray-100 rounded-2xl border border-gray-200 text-xs font-bold">
            <button
              onClick={() => { setMode('login'); setErrorMsg(''); }}
              className={`py-2.5 rounded-xl transition-all ${
                mode === 'login' 
                  ? 'bg-gray-900 text-white shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sign In to Account
            </button>
            <button
              onClick={() => { setMode('register'); setErrorMsg(''); }}
              className={`py-2.5 rounded-xl transition-all ${
                mode === 'register' 
                  ? 'bg-gray-900 text-white shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Create Free Account
            </button>
          </div>

          {/* Error Message Banner */}
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start space-x-2 text-xs text-red-700 animate-fadeIn">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* LOGIN FORM */}
          {mode === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 animate-fadeIn">
              
              <div>
                <label className="text-xs font-bold text-gray-800 mb-1.5 flex items-center space-x-1.5">
                  <Mail className="w-3.5 h-3.5 text-blue-600" />
                  <span>Email Address or Mobile Number</span>
                </label>
                <input
                  type="text"
                  value={loginIdentifier}
                  onChange={(e) => setLoginIdentifier(e.target.value)}
                  placeholder="e.g. rahul.architect@buildiqo.ai or +91 98765 43210"
                  className="w-full px-3.5 py-2.5 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-gray-800 flex items-center space-x-1.5">
                    <Lock className="w-3.5 h-3.5 text-blue-600" />
                    <span>Password</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => setErrorMsg('Demo password is: password123')}
                    className="text-[11px] font-bold text-blue-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your account password"
                    className="w-full px-3.5 py-2.5 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50 pr-10"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center space-x-2 text-xs text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-600"
                  />
                  <span>Keep me signed in on this device</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gray-900 text-white font-extrabold text-xs hover:bg-gray-800 shadow-md flex items-center justify-center space-x-2 group transition-all"
              >
                <span>Sign In & Open Workspace</span>
                <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Quick Demo Login Shortcuts */}
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <span className="text-[10px] uppercase font-extrabold text-gray-400 tracking-wider block text-center">
                  Instant One-Click Demo Access
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('architect')}
                    className="p-2.5 rounded-xl border border-blue-200 bg-blue-50/50 hover:bg-blue-50 text-left transition-colors"
                  >
                    <span className="text-xs font-black text-gray-900 block">Ar. Rahul Sharma</span>
                    <span className="text-[10px] text-blue-800 font-semibold">Architect Profile</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDemo('homeowner')}
                    className="p-2.5 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-left transition-colors"
                  >
                    <span className="text-xs font-black text-gray-900 block">Priya Patel</span>
                    <span className="text-[10px] text-gray-600 font-semibold">Homeowner Profile</span>
                  </button>
                </div>
                
                {/* Website Owner / Admin Login */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLoginIdentifier('admin@buildiqo.ai');
                      setLoginPassword('admin123');
                      const res = login('admin@buildiqo.ai', 'admin123');
                      if (res.success && onAuthSuccess) onAuthSuccess(res.user);
                    }}
                    className="w-full p-2.5 rounded-xl border border-blue-300 bg-blue-50 hover:bg-blue-100 text-left transition-colors flex items-center justify-between"
                  >
                    <div>
                      <span className="text-xs font-black text-blue-950 block">🔑 Website Owner / Admin Login</span>
                      <span className="text-[10px] text-blue-700 font-bold">admin@buildiqo.ai (View Customer Leads & Requirements)</span>
                    </div>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-blue-600 text-white">Owner Portal</span>
                  </button>
                </div>
              </div>

            </form>
          )}

          {/* REGISTER FORM */}
          {mode === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5 animate-fadeIn">
              
              <div>
                <label className="text-xs font-bold text-gray-800 mb-1 block">Full Name *</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="e.g. Vikramaditya Reddy"
                    className="w-full pl-9 pr-3.5 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-800 mb-1 block">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="vikram@example.com"
                      className="w-full pl-9 pr-3.5 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-800 mb-1 block">Mobile Number (+91)</label>
                  <div className="relative">
                    <Phone className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-9 pr-3.5 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-gray-800 mb-1 block">Primary Role</label>
                <select
                  value={regRole}
                  onChange={(e) => setRegRole(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-white"
                >
                  <option value="Homeowner / Individual Builder">Homeowner / Individual Builder</option>
                  <option value="Architect / Structural Designer">Architect / Structural Designer</option>
                  <option value="Civil Contractor / Builder">Civil Contractor / Builder</option>
                  <option value="Interior Designer / MEP Engineer">Interior Designer / MEP Engineer</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-800 mb-1 block">Create Password *</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full px-3 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-gray-800 mb-1 block">Confirm Password *</label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full px-3 py-2 text-xs font-bold text-gray-900 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-600 bg-gray-50/50"
                    required
                  />
                </div>
              </div>

              <label className="flex items-start space-x-2 text-[11px] text-gray-600 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                  className="w-3.5 h-3.5 text-blue-600 rounded focus:ring-blue-600 mt-0.5"
                />
                <span>I agree to the Buildiqo.ai Terms of Service and Privacy Policy.</span>
              </label>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gray-900 text-white font-extrabold text-xs hover:bg-gray-800 shadow-md flex items-center justify-center space-x-2 group transition-all"
              >
                <span>Create Account & Start Planning</span>
                <ArrowRight className="w-4 h-4 text-blue-400 group-hover:translate-x-1 transition-transform" />
              </button>

            </form>
          )}

          {/* Guest Access Option */}
          <div className="pt-2 text-center">
            <button
              onClick={handleGuestEntry}
              className="text-xs font-bold text-gray-500 hover:text-gray-900 inline-flex items-center space-x-1 transition-colors"
            >
              <span>Or Explore as Guest (No Registration Needed) →</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}