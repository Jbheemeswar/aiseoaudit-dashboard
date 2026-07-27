import React, { useState, useRef } from 'react';
import ApiConfigurationSection from './ApiConfigurationSection';
import UserPreferencesSection from './UserPreferencesSection';
import AuditSettingsSection from './AuditSettingsSection';
import { isValidUrl, isValidApiKey, isValidCrawlDepth } from '../../utils/validation';
import { useSettings } from '../../context/SettingsContext';
import '../styles/SettingsForm.css';

const SettingsForm = () => {
  const { settings, updateSettings } = useSettings();
  const [formErrors, setFormErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [localSettings, setLocalSettings] = useState(settings);
  const successTimeoutRef = useRef(null);

  const handleUpdate = (newSettings) => {
    setLocalSettings(newSettings);
  };

  const validateForm = () => {
    const errors = {};

    // Validate API Configuration
    if (!isValidApiKey(localSettings.api.key)) {
      errors['api.key'] = 'API Key is required';
    }

    if (!localSettings.api.baseUrl) {
      errors['api.baseUrl'] = 'API Base URL is required';
    } else if (!isValidUrl(localSettings.api.baseUrl)) {
      errors['api.baseUrl'] = 'API Base URL must be a valid http:// or https:// URL';
    }

    // Validate Audit Settings
    if (!isValidCrawlDepth(localSettings.audit.crawlDepth)) {
      errors['audit.crawlDepth'] = 'Crawl depth must be between 1 and 10';
    }

    return errors;
  };

  const handleSave = (e) => {
    e.preventDefault();

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setSuccessMessage('');
      return;
    }

    // Save settings
    updateSettings(localSettings);
    setFormErrors({});
    setSuccessMessage('Settings saved successfully!');

    // Clear success message after 3 seconds
    if (successTimeoutRef.current) {
      clearTimeout(successTimeoutRef.current);
    }
    successTimeoutRef.current = setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  const handleReset = () => {
    setLocalSettings(settings);
    setFormErrors({});
    setSuccessMessage('');
  };

  if (!localSettings || Object.keys(localSettings).length === 0) {
    return <div className="settings-form__loading">Loading settings...</div>;
  }

  return (
    <div className="settings-form">
      <h1 className="settings-form__heading">Dashboard Settings</h1>

      {successMessage && (
        <div className="settings-form__success" role="status" aria-live="polite">
          {successMessage}
        </div>
      )}

      <form onSubmit={handleSave} className="settings-form__form">
        <div className="settings-form__sections">
          <ApiConfigurationSection
            settings={localSettings}
            onUpdate={handleUpdate}
            errors={formErrors}
          />
          <UserPreferencesSection
            settings={localSettings}
            onUpdate={handleUpdate}
          />
          <AuditSettingsSection
            settings={localSettings}
            onUpdate={handleUpdate}
            errors={formErrors}
          />
        </div>

        <div className="settings-form__actions">
          <button
            type="submit"
            className="settings-form__button settings-form__button--primary"
          >
            Save Settings
          </button>
          <button
            type="button"
            className="settings-form__button settings-form__button--secondary"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>

        {Object.keys(formErrors).length > 0 && (
          <div className="settings-form__error-summary" role="alert">
            <p className="settings-form__error-title">
              Please fix the following errors before saving:
            </p>
            <ul className="settings-form__error-list">
              {Object.entries(formErrors).map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          </div>
        )}
      </form>
    </div>
  );
};

export default SettingsForm;
