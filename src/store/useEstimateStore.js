import { useState, useEffect } from 'react';
import { INITIAL_PROJECT_STATE } from '../data/defaults';
import { calculateEstimation } from '../utils/calculator';

const STORAGE_KEY_ACTIVE = 'buildiqo_ai_active_project';
const STORAGE_KEY_SAVED = 'buildiqo_ai_saved_list';
const STORAGE_KEY_SETTINGS = 'buildiqo_ai_user_settings';
const STORAGE_KEY_AUTH = 'buildiqo_ai_auth_user';
const STORAGE_KEY_USERS = 'buildiqo_ai_registered_users';
const STORAGE_KEY_LEADS = 'buildiqo_ai_customer_leads';
const STORAGE_KEY_SUB = 'buildiqo_ai_active_subscription';

export function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_ACTIVE);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error loading active project:', e);
  }
  return INITIAL_PROJECT_STATE;
}

export function getSavedProjects() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_SAVED);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading saved projects:', e);
  }
  return [];
}

export function getSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading settings:', e);
  }
  return {
    currency: 'INR',
    currencySymbol: '₹',
    currencyRate: 1.0,
    unitSystem: 'sqft',
  };
}

export function getAuthUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_AUTH);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading auth user:', e);
  }
  return null;
}

export function getRegisteredUsers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_USERS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading users list:', e);
  }
  return [
    {
      id: 'usr_owner',
      name: 'Raja (Platform Owner)',
      email: 'admin@buildiqo.ai',
      phone: '+91 99000 11223',
      role: 'Platform Owner & Super Admin',
      password: 'admin123',
      isAdmin: true
    },
    {
      id: 'usr_demo_1',
      name: 'Ar. Rahul Sharma',
      email: 'rahul.architect@buildiqo.ai',
      phone: '+91 98765 43210',
      role: 'Architect / Structural Designer',
      password: 'password123',
      isAdmin: false
    },
    {
      id: 'usr_demo_2',
      name: 'Priya Patel',
      email: 'priya.patel@gmail.com',
      phone: '+91 98123 45678',
      role: 'Homeowner / Individual Builder',
      password: 'password123',
      isAdmin: false
    }
  ];
}

export function getInitialLeads() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_LEADS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading leads:', e);
  }
  return [
    {
      id: 'lead_101',
      customerName: 'Rajesh Kumar',
      email: 'rajesh.k@gmail.com',
      phone: '+91 98450 12345',
      projectTitle: 'Greenwood Villa G+1',
      city: 'Bengaluru (Karnataka)',
      plotDimensions: '30 × 50 ft (1,500 sq.ft)',
      builtupArea: 2450,
      tier: 'Luxury Package',
      estimatedBudget: 9850000,
      pdfDownloaded: true,
      status: 'New Inquiry',
      submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      notes: 'Customer downloaded formal BOQ report. Interested in turnkey civil contract with structural warranty.'
    },
    {
      id: 'lead_102',
      customerName: 'Vikram & Ananya Sen',
      email: 'vikram.sen@outlook.com',
      phone: '+91 97312 88990',
      projectTitle: 'Whitefield Duplex Residence',
      city: 'Bengaluru (Karnataka)',
      plotDimensions: '40 × 60 ft (2,400 sq.ft)',
      builtupArea: 3200,
      tier: 'Premium Package',
      estimatedBudget: 12500000,
      pdfDownloaded: true,
      status: 'Contacted',
      submittedAt: new Date(Date.now() - 3600000 * 18).toISOString(),
      notes: 'Requires AAC block masonry and Saint-Gobain glazing. Site excavation planned for next month.'
    },
    {
      id: 'lead_103',
      customerName: 'Sneha Deshmukh',
      email: 'sneha.deshmukh@gmail.com',
      phone: '+91 98220 44556',
      projectTitle: 'Pune Modern Townhouse',
      city: 'Pune (Maharashtra)',
      plotDimensions: '30 × 40 ft (1,200 sq.ft)',
      builtupArea: 1900,
      tier: 'Standard Package',
      estimatedBudget: 4650000,
      pdfDownloaded: true,
      status: 'Quote Sent',
      submittedAt: new Date(Date.now() - 3600000 * 42).toISOString(),
      notes: 'Customer looking for verified contractor tenders matching Buildiqo BOQ schedule.'
    }
  ];
}

export function getActiveSubscription() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_SUB);
    if (saved) return JSON.parse(saved);
  } catch (e) {}
  return {
    planId: 'free',
    name: 'Starter Plan',
    billingCycle: 'monthly',
    status: 'active',
    renewsAt: 'Never (Free Forever)'
  };
}

// Global reactive state
let globalState = getInitialState();
let globalSaved = getSavedProjects();
let globalSettings = getSettings();
let globalAuth = getAuthUser();
let globalUsers = getRegisteredUsers();
let globalLeads = getInitialLeads();
let globalSub = getActiveSubscription();
let listeners = [];

function notify() {
  listeners.forEach(fn => fn({ 
    state: globalState, 
    saved: globalSaved, 
    settings: globalSettings,
    auth: globalAuth,
    users: globalUsers,
    leads: globalLeads,
    subscription: globalSub
  }));
  try {
    localStorage.setItem(STORAGE_KEY_ACTIVE, JSON.stringify(globalState));
    localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(globalSaved));
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(globalSettings));
    if (globalAuth) {
      localStorage.setItem(STORAGE_KEY_AUTH, JSON.stringify(globalAuth));
    } else {
      localStorage.removeItem(STORAGE_KEY_AUTH);
    }
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(globalUsers));
    localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(globalLeads));
    localStorage.setItem(STORAGE_KEY_SUB, JSON.stringify(globalSub));
  } catch (e) {
    console.error('Storage write error:', e);
  }
}

export function useEstimateStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    const handler = () => setTick(t => t + 1);
    listeners.push(handler);
    return () => {
      listeners = listeners.filter(l => l !== handler);
    };
  }, []);

  const estimation = calculateEstimation(globalState);

  const updateState = (updater) => {
    if (typeof updater === 'function') {
      globalState = updater(globalState);
    } else {
      globalState = { ...globalState, ...updater };
    }
    notify();
  };

  const updateSettings = (newSettings) => {
    globalSettings = { ...globalSettings, ...newSettings };
    notify();
  };

  // Auth Methods
  const login = (emailOrPhone, password) => {
    // Check owner / admin
    if ((emailOrPhone.toLowerCase() === 'admin@buildiqo.ai' || emailOrPhone.toLowerCase() === 'owner@buildiqo.ai') && (password === 'admin123' || password === 'BuildiqoAdmin@2026#' || password === 'admin')) {
      const ownerUser = {
        id: 'usr_owner',
        name: 'Raja (Platform Owner)',
        email: 'admin@buildiqo.ai',
        phone: '+91 99000 11223',
        role: 'Platform Owner & Super Admin',
        avatar: 'AD',
        isAdmin: true
      };
      globalAuth = ownerUser;
      notify();
      return { success: true, user: ownerUser };
    }

    const user = globalUsers.find(
      u => (u.email.toLowerCase() === emailOrPhone.toLowerCase() || u.phone === emailOrPhone) && u.password === password
    );

    if (user) {
      const authUser = {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        avatar: user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
        isAdmin: !!user.isAdmin
      };
      globalAuth = authUser;
      notify();
      return { success: true, user: authUser };
    }

    // Fallback demo logins
    if (password === 'password123' || password === 'admin' || password === 'demo') {
      const fallbackUser = {
        id: `usr_${Date.now()}`,
        name: emailOrPhone.split('@')[0] || 'Buildiqo User',
        email: emailOrPhone.includes('@') ? emailOrPhone : `${emailOrPhone}@buildiqo.ai`,
        phone: '+91 98765 00000',
        role: 'Homeowner / Builder',
        avatar: 'BU',
        isAdmin: false
      };
      globalAuth = fallbackUser;
      notify();
      return { success: true, user: fallbackUser };
    }

    return { success: false, error: 'Invalid email/phone or password. (Hint: Use password123 or admin123)' };
  };

  const register = (userData) => {
    const existing = globalUsers.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      return { success: false, error: 'An account with this email address already exists. Please login instead.' };
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+91 99999 88888',
      role: userData.role || 'Homeowner / Individual Builder',
      password: userData.password,
      avatar: userData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      isAdmin: false
    };

    globalUsers = [...globalUsers, newUser];
    globalAuth = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      avatar: newUser.avatar,
      isAdmin: false
    };
    notify();
    return { success: true, user: globalAuth };
  };

  const loginAsGuest = () => {
    const guestUser = {
      id: 'usr_guest',
      name: 'Guest Builder',
      email: 'guest@buildiqo.ai',
      phone: '+91 Guest',
      role: 'Guest / Explorer',
      avatar: 'GB',
      isGuest: true,
      isAdmin: false
    };
    globalAuth = guestUser;
    notify();
    return { success: true, user: guestUser };
  };

  const logout = () => {
    globalAuth = null;
    notify();
  };

  // Lead / Customer Requirement capture on PDF download or Inquiry submission
  const captureCustomerLead = (leadData = {}) => {
    const newLead = {
      id: `lead_${Date.now().toString().slice(-6)}`,
      customerName: leadData.name || globalAuth?.name || 'Customer (' + (globalState.projectName || 'New Project') + ')',
      email: leadData.email || globalAuth?.email || 'customer@buildiqo.ai',
      phone: leadData.phone || globalAuth?.phone || '+91 98' + Math.floor(10000000 + Math.random() * 90000000),
      projectTitle: globalState.projectName || 'My Dream Residence',
      city: estimation.city?.name || 'Bengaluru',
      plotDimensions: `${globalState.plotWidth} × ${globalState.plotLength} ft (${globalState.plotWidth * globalState.plotLength} sq.ft)`,
      builtupArea: estimation.totalBuiltupArea,
      tier: (globalState.tier || 'standard').toUpperCase() + ' PACKAGE',
      estimatedBudget: estimation.grandTotalCost,
      pdfDownloaded: true,
      status: 'New Inquiry',
      submittedAt: new Date().toISOString(),
      notes: leadData.notes || 'Customer downloaded formal QS BOQ PDF Report.'
    };

    globalLeads = [newLead, ...globalLeads];
    notify();
    return newLead;
  };

  const updateLeadStatus = (leadId, newStatus) => {
    globalLeads = globalLeads.map(l => l.id === leadId ? { ...l, status: newStatus } : l);
    notify();
  };

  const deleteLead = (leadId) => {
    globalLeads = globalLeads.filter(l => l.id !== leadId);
    notify();
  };

  // Subscription methods
  const updateSubscription = (planId, billingCycle = 'yearly') => {
    const planNames = {
      free: 'Starter Plan',
      pro: 'Professional (Architect / QS)',
      enterprise: 'Enterprise Contractor Suite'
    };
    globalSub = {
      planId,
      name: planNames[planId] || 'Professional Plan',
      billingCycle,
      status: 'active',
      renewsAt: billingCycle === 'yearly' ? 'August 31, 2027' : 'September 30, 2026'
    };
    notify();
  };

  const saveCurrentProject = (customName) => {
    const name = customName || globalState.projectName || 'My Home Estimation';
    const updatedState = { ...globalState, projectName: name };
    globalState = updatedState;
    
    const existingIndex = globalSaved.findIndex(p => p.id === globalState.id);
    const summary = {
      id: globalState.id || `proj_${Date.now()}`,
      name,
      city: globalState.city,
      tier: globalState.tier,
      totalCost: estimation.grandTotalCost,
      totalBua: estimation.totalBuiltupArea,
      ratePerSqFt: estimation.costPerSqFt,
      numFloors: globalState.numFloors,
      savedAt: new Date().toISOString(),
      stateSnapshot: JSON.parse(JSON.stringify(globalState))
    };

    if (existingIndex >= 0) {
      globalSaved[existingIndex] = summary;
    } else {
      summary.id = globalState.id || summary.id;
      globalState.id = summary.id;
      globalSaved = [summary, ...globalSaved];
    }
    notify();
    return summary;
  };

  const loadProject = (projectId) => {
    const found = globalSaved.find(p => p.id === projectId);
    if (found && found.stateSnapshot) {
      globalState = JSON.parse(JSON.stringify(found.stateSnapshot));
      notify();
      return true;
    }
    return false;
  };

  const deleteProject = (projectId) => {
    globalSaved = globalSaved.filter(p => p.id !== projectId);
    notify();
  };

  const resetToNewProject = () => {
    globalState = {
      ...INITIAL_PROJECT_STATE,
      id: `proj_${Date.now()}`,
      projectName: 'New Construction Project'
    };
    notify();
  };

  return {
    state: globalState,
    savedProjects: globalSaved,
    settings: globalSettings,
    currentUser: globalAuth,
    registeredUsers: globalUsers,
    leads: globalLeads,
    subscription: globalSub,
    estimation,
    updateState,
    updateSettings,
    login,
    register,
    loginAsGuest,
    logout,
    captureCustomerLead,
    updateLeadStatus,
    deleteLead,
    updateSubscription,
    saveCurrentProject,
    loadProject,
    deleteProject,
    resetToNewProject
  };
}

export function formatCurrency(amount, currency = 'INR', currencySymbol = '₹') {
  if (typeof amount !== 'number' || isNaN(amount)) return `${currencySymbol}0`;
  
  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2);
    return `${currencySymbol}${cr} Cr`;
  }
  if (amount >= 100000) {
    const l = (amount / 100000).toFixed(2);
    return `${currencySymbol}${l} L`;
  }
  return `${currencySymbol}${amount.toLocaleString('en-IN')}`;
}

export function formatNumber(num) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  return num.toLocaleString('en-IN');
}