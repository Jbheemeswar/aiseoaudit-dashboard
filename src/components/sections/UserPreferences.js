import React from 'react';
import '../../styles/FormSection.css';

function UserPreferences({ settings, onSettingChange }) {
  return (
    <div className="form-section">
      <h2>User Preferences</h2>
      <p className="section-description">
        Customize your dashboard experience and notification preferences
      </p>

      <div className="form-group">
        <label htmlFor="theme">Theme</label>
        <select
          id="theme"
          className="form-select"
          value={settings.theme}
          onChange={(e) => onSettingChange('theme', e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="auto">Auto (System Default)</option>
        </select>
        <small className="form-hint">
          Choose your preferred color scheme for the dashboard
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="language">Language</label>
        <select
          id="language"
          className="form-select"
          value={settings.language}
          onChange={(e) => onSettingChange('language', e.target.value)}
        >
          <option value="en">English</option>
          <option value="es">Spanish (Español)</option>
          <option value="fr">French (Français)</option>
          <option value="de">German (Deutsch)</option>
          <option value="ja">Japanese (日本語)</option>
        </select>
        <small className="form-hint">
          Select the language for the dashboard interface
        </small>
      </div>

      <div className="form-group form-checkbox">
        <input
          id="notificationsEnabled"
          type="checkbox"
          checked={settings.notificationsEnabled}
          onChange={(e) => onSettingChange('notificationsEnabled', e.target.checked)}
        />
        <label htmlFor="notificationsEnabled">Enable Notifications</label>
        <small className="form-hint">
          Receive notifications when audits complete or issues are detected
        </small>
      </div>

      <div className="info-box">
        <h4>💡 Theme Tip</h4>
        <p>
          Selecting "Auto" will match your system's light or dark mode preference. You can also
          manually override it at any time.
        </p>
      </div>
    </div>
  );
}

export default UserPreferences;
