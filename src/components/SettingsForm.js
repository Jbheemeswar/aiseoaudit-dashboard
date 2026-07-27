import React, { useState } from 'react';
import { useSettings } from '../context/SettingsContext';
import ApiConfiguration from './sections/ApiConfiguration';
import UserPreferences from './sections/UserPreferences';
import AuditSettings from './sections/AuditSettings';
import '../styles/SettingsForm.css';

function SettingsForm() {
  const { settings, updateSettings, saveSettings, resetSettings, saved } = useSettings();
  const [activeTab, setActiveTab] = useState('api');

  const handleSettingChange = (key, value) => {
    updateSettings({
      ...settings,
      [key]: value,
    });
  };

  const handleSave = async () => {
    const success = await saveSettings();
    if (!success) {
      alert('Failed to save settings. Please try again.');
    }
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset all settings to defaults?')) {
      resetSettings();
    }
  };

  return (
    <div className="settings-form-container">
      <div className="settings-header">
        <h1>Dashboard Settings</h1>
        <p>Configure your SEO audit dashboard preferences and API settings</p>
      </div>

      {saved && <div className="success-message">✓ Settings saved successfully</div>}

      <div className="settings-tabs">
        <button
          className={`tab-button ${activeTab === 'api' ? 'active' : ''}`}
          onClick={() => setActiveTab('api')}
        >
          API Configuration
        </button>
        <button
          className={`tab-button ${activeTab === 'preferences' ? 'active' : ''}`}
          onClick={() => setActiveTab('preferences')}
        >
          User Preferences
        </button>
        <button
          className={`tab-button ${activeTab === 'audit' ? 'active' : ''}`}
          onClick={() => setActiveTab('audit')}
        >
          Audit Settings
        </button>
      </div>

      <div className="settings-content">
        {activeTab === 'api' && (
          <ApiConfiguration settings={settings} onSettingChange={handleSettingChange} />
        )}
        {activeTab === 'preferences' && (
          <UserPreferences settings={settings} onSettingChange={handleSettingChange} />
        )}
        {activeTab === 'audit' && (
          <AuditSettings settings={settings} onSettingChange={handleSettingChange} />
        )}
      </div>

      <div className="settings-actions">
        <button className="button button-primary" onClick={handleSave}>
          Save Settings
        </button>
        <button className="button button-secondary" onClick={handleReset}>
          Reset to Defaults
        </button>
      </div>
    </div>
  );
}

export default SettingsForm;
