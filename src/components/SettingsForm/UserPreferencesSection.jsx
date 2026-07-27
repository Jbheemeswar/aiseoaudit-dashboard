import React from 'react';
import FormField from '../FormField';

const UserPreferencesSection = ({ settings, onUpdate }) => {
  const handleThemeChange = (e) => {
    const newSettings = {
      ...settings,
      preferences: {
        ...settings.preferences,
        theme: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  const handleLanguageChange = (e) => {
    const newSettings = {
      ...settings,
      preferences: {
        ...settings.preferences,
        language: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  const handleNotificationsChange = (e) => {
    const newSettings = {
      ...settings,
      preferences: {
        ...settings.preferences,
        notifications: e.target.checked,
      },
    };
    onUpdate(newSettings);
  };

  return (
    <section className="settings-section">
      <h2 className="settings-section__title">User Preferences</h2>
      <div className="settings-section__content">
        <div className="form-field">
          <label htmlFor="theme-select" className="form-field__label">
            Theme
          </label>
          <select
            id="theme-select"
            value={settings.preferences.theme}
            onChange={handleThemeChange}
            className="form-field__input"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="language-select" className="form-field__label">
            Language
          </label>
          <select
            id="language-select"
            value={settings.preferences.language}
            onChange={handleLanguageChange}
            className="form-field__input"
          >
            <option value="english">English</option>
            <option value="spanish">Spanish</option>
            <option value="french">French</option>
          </select>
        </div>

        <div className="form-field form-field--checkbox">
          <label htmlFor="notifications-toggle" className="form-field__label">
            <input
              id="notifications-toggle"
              type="checkbox"
              checked={settings.preferences.notifications}
              onChange={handleNotificationsChange}
              className="form-field__checkbox"
            />
            <span>Enable Notifications</span>
          </label>
        </div>
      </div>
    </section>
  );
};

export default UserPreferencesSection;
