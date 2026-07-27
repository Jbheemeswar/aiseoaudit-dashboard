import React from 'react';
import '../../styles/FormSection.css';

function ApiConfiguration({ settings, onSettingChange }) {
  return (
    <div className="form-section">
      <h2>API Configuration</h2>
      <p className="section-description">
        Configure your API credentials and endpoint settings for the SEO audit service
      </p>

      <div className="form-group">
        <label htmlFor="apiKey">API Key *</label>
        <input
          id="apiKey"
          type="password"
          className="form-input"
          value={settings.apiKey}
          onChange={(e) => onSettingChange('apiKey', e.target.value)}
          placeholder="Enter your API key"
        />
        <small className="form-hint">
          Your API key is encrypted and only used for authentication. Never share it.
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="apiBaseUrl">API Base URL *</label>
        <input
          id="apiBaseUrl"
          type="url"
          className="form-input"
          value={settings.apiBaseUrl}
          onChange={(e) => onSettingChange('apiBaseUrl', e.target.value)}
          placeholder="https://api.example.com"
        />
        <small className="form-hint">
          The base URL for the SEO audit API endpoints
        </small>
      </div>

      <div className="info-box">
        <h4>ℹ️ Need an API Key?</h4>
        <p>
          Visit your <a href="https://example.com/dashboard/api" target="_blank" rel="noopener noreferrer">
            API dashboard
          </a> to generate or manage your API keys.
        </p>
      </div>
    </div>
  );
}

export default ApiConfiguration;
