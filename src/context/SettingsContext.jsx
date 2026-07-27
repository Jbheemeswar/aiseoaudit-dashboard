import React, { createContext, useState, useCallback, useEffect } from 'react';
import { getSettings, saveSettings } from '../utils/storage';

const SettingsContext = createContext();

const DEFAULT_SETTINGS = {
  api: {
    key: '',
    baseUrl: '',
  },
  preferences: {
    theme: 'system',
    language: 'english',
    notifications: true,
  },
  audit: {
    crawlDepth: 3,
    frequency: 'manual',
    excludedUrls: '',
  },
};

export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from localStorage on mount
  useEffect(() => {
    const saved = getSettings();
    if (Object.keys(saved).length > 0) {
      setSettings(saved);
    }
    setIsLoading(false);
  }, []);

  const updateSettings = useCallback((newSettings) => {
    setSettings(newSettings);
    saveSettings(newSettings);
  }, []);

  const value = {
    settings,
    updateSettings,
    isLoading,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = React.useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
};
