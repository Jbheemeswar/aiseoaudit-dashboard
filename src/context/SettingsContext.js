import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    // API Configuration
    apiKey: '',
    apiBaseUrl: 'https://api.example.com',

    // User Preferences
    theme: 'light',
    notificationsEnabled: true,
    language: 'en',

    // Audit Settings
    crawlDepth: 3,
    scanFrequency: 'weekly',
    excludedUrls: '',
  });

  const [saved, setSaved] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('auditDashboardSettings');
    if (savedSettings) {
      try {
        setSettings(JSON.parse(savedSettings));
      } catch (error) {
        console.error('Failed to load settings from localStorage:', error);
      }
    }
  }, []);

  const updateSettings = (newSettings) => {
    setSettings(newSettings);
  };

  const saveSettings = async () => {
    try {
      localStorage.setItem('auditDashboardSettings', JSON.stringify(settings));
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);

      // Call API to persist settings on backend
      await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      return true;
    } catch (error) {
      console.error('Failed to save settings:', error);
      return false;
    }
  };

  const resetSettings = () => {
    setSettings({
      apiKey: '',
      apiBaseUrl: 'https://api.example.com',
      theme: 'light',
      notificationsEnabled: true,
      language: 'en',
      crawlDepth: 3,
      scanFrequency: 'weekly',
      excludedUrls: '',
    });
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, saveSettings, resetSettings, saved }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within SettingsProvider');
  }
  return context;
}
