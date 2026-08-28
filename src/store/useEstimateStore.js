import { useState, useEffect } from 'react';
import { INITIAL_PROJECT_STATE } from '../data/defaults';
import { calculateEstimation } from '../utils/calculator';

const STORAGE_KEY_ACTIVE = 'buildiqo_ai_active_project';
const STORAGE_KEY_SAVED = 'buildiqo_ai_saved_list';
const STORAGE_KEY_SETTINGS = 'buildiqo_ai_user_settings';
const STORAGE_KEY_AUTH = 'buildiqo_ai_auth_user';
const STORAGE_KEY_USERS = 'buildiqo_ai_registered_users';

export function getInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_ACTIVE);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Error loading active project from storage:', e);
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
      id: 'usr_demo_1',
      name: 'Ar. Rahul Sharma',
      email: 'rahul.architect@buildiqo.ai',
      phone: '+91 98765 43210',
      role: 'Architect / Structural Designer',
      password: 'password123'
    },
    {
      id: 'usr_demo_2',
      name: 'Priya Patel',
      email: 'priya.patel@gmail.com',
      phone: '+91 98123 45678',
      role: 'Homeowner / Individual Builder',
      password: 'password123'
    }
  ];
}

// Global reactive state
let globalState = getInitialState();
let globalSaved = getSavedProjects();
let globalSettings = getSettings();
let globalAuth = getAuthUser();
let globalUsers = getRegisteredUsers();
let listeners = [];

function notify() {
  listeners.forEach(fn => fn({ 
    state: globalState, 
    saved: globalSaved, 
    settings: globalSettings,
    auth: globalAuth,
    users: globalUsers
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
        avatar: user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
      };
      globalAuth = authUser;
      notify();
      return { success: true, user: authUser };
    }

    // Allow demo password fallback for quick testing
    if (password === 'password123' || password === 'admin' || password === 'demo') {
      const fallbackUser = {
        id: `usr_${Date.now()}`,
        name: emailOrPhone.split('@')[0] || 'Buildiqo User',
        email: emailOrPhone.includes('@') ? emailOrPhone : `${emailOrPhone}@buildiqo.ai`,
        phone: '+91 98765 00000',
        role: 'Homeowner / Builder',
        avatar: 'BU'
      };
      globalAuth = fallbackUser;
      notify();
      return { success: true, user: fallbackUser };
    }

    return { success: false, error: 'Invalid email/phone or password. (Hint: Use password123 or click Quick Demo Login)' };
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
      avatar: userData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    };

    globalUsers = [...globalUsers, newUser];
    globalAuth = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone,
      role: newUser.role,
      avatar: newUser.avatar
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
      isGuest: true
    };
    globalAuth = guestUser;
    notify();
    return { success: true, user: guestUser };
  };

  const logout = () => {
    globalAuth = null;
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
    estimation,
    updateState,
    updateSettings,
    login,
    register,
    loginAsGuest,
    logout,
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