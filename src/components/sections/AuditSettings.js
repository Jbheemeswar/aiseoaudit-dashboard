import React from 'react';
import '../../styles/FormSection.css';

function AuditSettings({ settings, onSettingChange }) {
  return (
    <div className="form-section">
      <h2>Audit Settings</h2>
      <p className="section-description">
        Configure how your website audits are performed and scheduled
      </p>

      <div className="form-group">
        <label htmlFor="crawlDepth">Crawl Depth (pages)</label>
        <div className="input-with-unit">
          <input
            id="crawlDepth"
            type="number"
            className="form-input"
            min="1"
            max="10"
            value={settings.crawlDepth}
            onChange={(e) => onSettingChange('crawlDepth', parseInt(e.target.value, 10))}
          />
          <span className="unit-label">pages</span>
        </div>
        <small className="form-hint">
          Maximum number of pages to crawl during an audit (1-10). Higher values take longer.
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="scanFrequency">Scan Frequency</label>
        <select
          id="scanFrequency"
          className="form-select"
          value={settings.scanFrequency}
          onChange={(e) => onSettingChange('scanFrequency', e.target.value)}
        >
          <option value="manual">Manual Only</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
        <small className="form-hint">
          How often automated audits should run for your tracked websites
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="excludedUrls">Excluded URLs</label>
        <textarea
          id="excludedUrls"
          className="form-textarea"
          value={settings.excludedUrls}
          onChange={(e) => onSettingChange('excludedUrls', e.target.value)}
          placeholder="/admin&#10;/private&#10;/temp"
          rows="5"
        />
        <small className="form-hint">
          Enter one URL pattern per line that should be excluded from audits (e.g., /admin, /login)
        </small>
      </div>

      <div className="settings-summary">
        <h4>Current Configuration</h4>
        <ul>
          <li>Crawl up to <strong>{settings.crawlDepth}</strong> pages per audit</li>
          <li>Run audits <strong>{settings.scanFrequency}</strong></li>
          <li>
            Excluding <strong>{settings.excludedUrls.split('\n').filter(u => u.trim()).length}</strong> URL
            {settings.excludedUrls.split('\n').filter(u => u.trim()).length !== 1 ? 's' : ''}
          </li>
        </ul>
      </div>
    </div>
  );
}

export default AuditSettings;
