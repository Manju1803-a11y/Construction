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
const STORAGE_KEY_PAYMENTS = 'buildiqo_ai_customer_payments';

export function getInitialPayments() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PAYMENTS);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error('Error reading payments:', e);
  }
  return [
    {
      id: 'pay_demo_101',
      userId: 'usr_demo_1',
      userName: 'Ar. Rahul Sharma',
      userEmail: 'rahul.architect@buildiqo.ai',
      userPhone: '+91 98765 43210',
      planId: 'pro',
      planName: 'Professional Plan (₹4,999/mo)',
      amount: '₹4,999',
      screenshotUrl: '/payment-qr.jpg',
      upiId: '8095586121@ybl',
      status: 'pending',
      submittedAt: new Date(Date.now() - 3600000 * 2).toISOString(),
      notes: 'Paid via PhonePe. Ref UTR: 426890123456'
    }
  ];
}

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
      firmName: 'Buildiqo.ai Platform HQ',
      password: 'admin123',
      isAdmin: true,
      hasSelectedPlan: true
    },
    {
      id: 'usr_demo_1',
      name: 'Ar. Rahul Sharma',
      email: 'rahul.architect@buildiqo.ai',
      phone: '+91 98765 43210',
      role: 'Architect / Structural Designer',
      firmName: 'Studio Vista Architects',
      password: 'password123',
      isAdmin: false,
      hasSelectedPlan: false
    },
    {
      id: 'usr_demo_2',
      name: 'Priya Patel',
      email: 'priya.patel@gmail.com',
      phone: '+91 98123 45678',
      role: 'Homeowner / Individual Builder',
      firmName: '',
      password: 'password123',
      isAdmin: false,
      hasSelectedPlan: false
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
    billingCycle: 'yearly',
    status: 'active',
    renewsAt: 'Never (Free Forever)',
    isPlanConfirmed: false
  };
}

// Global reactive store
let globalState = getInitialState();
let globalSaved = getSavedProjects();
let globalSettings = getSettings();
let globalAuth = getAuthUser();
let globalUsers = getRegisteredUsers();
let globalLeads = getInitialLeads();
let globalSub = getActiveSubscription();
let globalPayments = getInitialPayments();
let listeners = [];

function notify() {
  listeners.forEach(fn => fn({ 
    state: globalState, 
    saved: globalSaved, 
    settings: globalSettings,
    auth: globalAuth,
    users: globalUsers,
    leads: globalLeads,
    subscription: globalSub,
    payments: globalPayments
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
    localStorage.setItem(STORAGE_KEY_PAYMENTS, JSON.stringify(globalPayments));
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
    if ((emailOrPhone.toLowerCase() === 'admin@buildiqo.ai' || emailOrPhone.toLowerCase() === 'owner@buildiqo.ai') && (password === 'admin123' || password === 'BuildiqoAdmin@2026#' || password === 'admin')) {
      const ownerUser = {
        id: 'usr_owner',
        name: 'Raja (Platform Owner)',
        email: 'admin@buildiqo.ai',
        phone: '+91 99000 11223',
        role: 'Platform Owner & Super Admin',
        firmName: 'Buildiqo.ai Platform HQ',
        avatar: 'AD',
        isAdmin: true,
        hasSelectedPlan: true
      };
      globalAuth = ownerUser;
      globalSub = {
        ...globalSub,
        isPlanConfirmed: true,
        planId: 'enterprise',
        name: 'Enterprise Super Admin'
      };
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
        firmName: user.firmName || '',
        avatar: user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
        isAdmin: !!user.isAdmin,
        hasSelectedPlan: !!user.hasSelectedPlan
      };
      globalAuth = authUser;
      // Mark whether they need subscription onboarding
      if (!authUser.isAdmin) {
        globalSub = {
          ...globalSub,
          isPlanConfirmed: !!user.hasSelectedPlan
        };
      }
      notify();
      return { success: true, user: authUser };
    }

    if (password === 'password123' || password === 'admin' || password === 'demo') {
      const fallbackUser = {
        id: `usr_${Date.now()}`,
        name: emailOrPhone.split('@')[0] || 'Buildiqo User',
        email: emailOrPhone.includes('@') ? emailOrPhone : `${emailOrPhone}@buildiqo.ai`,
        phone: '+91 98765 00000',
        role: 'Homeowner / Individual Builder',
        firmName: '',
        avatar: 'BU',
        isAdmin: false,
        hasSelectedPlan: false
      };
      globalAuth = fallbackUser;
      globalSub = {
        ...globalSub,
        isPlanConfirmed: false
      };
      notify();
      return { success: true, user: fallbackUser };
    }

    return { success: false, error: 'Invalid email/phone or password. (Hint: Use password123)' };
  };

  const register = (userData) => {
    const existing = globalUsers.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existing) {
      return { success: false, error: 'An account with this email address already exists. Please sign in instead.' };
    }

    const newUser = {
      id: `usr_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone || '+91 99999 88888',
      role: userData.role || 'Homeowner / Individual Builder',
      firmName: userData.firmName || '',
      password: userData.password,
      avatar: userData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
      isAdmin: false,
      hasSelectedPlan: false
    };

    globalUsers = [...globalUsers, newUser];
    globalAuth = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      firmName: newUser.firmName,
      avatar: newUser.avatar,
      isAdmin: false,
      hasSelectedPlan: false
    };
    globalSub = {
      ...globalSub,
      isPlanConfirmed: false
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
      role: 'Homeowner / Individual Builder',
      firmName: '',
      avatar: 'GB',
      isGuest: true,
      isAdmin: false,
      hasSelectedPlan: false
    };
    globalAuth = guestUser;
    globalSub = {
      ...globalSub,
      isPlanConfirmed: false
    };
    notify();
    return { success: true, user: guestUser };
  };

  const logout = () => {
    globalAuth = null;
    globalSub = {
      ...globalSub,
      isPlanConfirmed: false
    };
    notify();
  };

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
      free: 'FREE Plan (₹0/mo)',
      pro: 'Professional Plan (₹4,999/mo)',
      pro_ai: 'Pro AI Plan (₹8,999/mo)',
      enterprise: 'Enterprise Plan'
    };
    globalSub = {
      planId,
      name: planNames[planId] || 'Professional Plan',
      billingCycle,
      status: 'active',
      renewsAt: billingCycle === 'yearly' ? 'September 1, 2027' : 'October 1, 2026',
      isPlanConfirmed: true
    };
    if (globalAuth) {
      globalAuth = { ...globalAuth, hasSelectedPlan: true };
    }
    notify();
  };

  const submitPayment = ({ planId, planName, amount, screenshotUrl, notes }) => {
    const newPayment = {
      id: `pay_${Date.now()}`,
      userId: globalAuth?.id || 'usr_guest',
      userName: globalAuth?.name || 'Valued Customer',
      userEmail: globalAuth?.email || 'customer@buildiqo.ai',
      userPhone: globalAuth?.phone || '+91 99999 88888',
      planId: planId || 'pro',
      planName: planName || (planId === 'pro_ai' ? 'Pro AI Plan (₹8,999/mo)' : 'Professional Plan (₹4,999/mo)'),
      amount: amount || (planId === 'pro_ai' ? '₹8,999' : '₹4,999'),
      screenshotUrl: screenshotUrl || '/payment-qr.jpg',
      upiId: '8095586121@ybl',
      status: 'pending',
      submittedAt: new Date().toISOString(),
      notes: notes || 'UPI payment screenshot attached by customer.'
    };

    globalPayments = [newPayment, ...globalPayments];
    globalSub = {
      ...globalSub,
      planId: newPayment.planId,
      name: newPayment.planName,
      paymentStatus: 'pending',
      isPlanConfirmed: false,
      pendingPayment: newPayment
    };
    notify();
    return newPayment;
  };

  const approvePayment = (paymentId) => {
    let approvedPayment = null;

    globalPayments = globalPayments.map(p => {
      if (p.id === paymentId) {
        approvedPayment = { ...p, status: 'approved', approvedAt: new Date().toISOString() };
        return approvedPayment;
      }
      return p;
    });

    if (approvedPayment) {
      // If the current active user or pending payment matches
      if (globalSub?.pendingPayment?.id === paymentId || globalAuth?.id === approvedPayment.userId || !globalAuth?.isAdmin) {
        globalSub = {
          ...globalSub,
          planId: approvedPayment.planId,
          name: approvedPayment.planName,
          status: 'active',
          paymentStatus: 'approved',
          isPlanConfirmed: true,
          pendingPayment: null
        };
        if (globalAuth) {
          globalAuth = { ...globalAuth, hasSelectedPlan: true };
        }
      }

      if (approvedPayment.userId) {
        globalUsers = globalUsers.map(u => u.id === approvedPayment.userId ? { ...u, hasSelectedPlan: true } : u);
      }
    }

    notify();
  };

  const rejectPayment = (paymentId, reason = 'Screenshot verification unsuccessful. Please re-upload or contact support.') => {
    globalPayments = globalPayments.map(p => {
      if (p.id === paymentId) {
        return { ...p, status: 'rejected', rejectionReason: reason, rejectedAt: new Date().toISOString() };
      }
      return p;
    });

    if (globalSub?.pendingPayment?.id === paymentId) {
      globalSub = {
        ...globalSub,
        paymentStatus: 'rejected',
        rejectionReason: reason
      };
    }
    notify();
  };

  const cancelPendingPayment = () => {
    globalSub = {
      ...globalSub,
      paymentStatus: 'none',
      pendingPayment: null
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
    payments: globalPayments,
    submitPayment,
    approvePayment,
    rejectPayment,
    cancelPendingPayment,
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