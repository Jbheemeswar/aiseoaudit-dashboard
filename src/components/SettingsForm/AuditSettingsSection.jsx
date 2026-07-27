import React from 'react';
import FormField from '../FormField';

const AuditSettingsSection = ({ settings, onUpdate, errors = {} }) => {
  const handleCrawlDepthChange = (e) => {
    const value = e.target.value;
    const newSettings = {
      ...settings,
      audit: {
        ...settings.audit,
        crawlDepth: value ? Number(value) : '',
      },
    };
    onUpdate(newSettings);
  };

  const handleFrequencyChange = (e) => {
    const newSettings = {
      ...settings,
      audit: {
        ...settings.audit,
        frequency: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  const handleExcludedUrlsChange = (e) => {
    const newSettings = {
      ...settings,
      audit: {
        ...settings.audit,
        excludedUrls: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  return (
    <section className="settings-section">
      <h2 className="settings-section__title">Audit Settings</h2>
      <div className="settings-section__content">
        <FormField
          label="Crawl Depth"
          id="crawl-depth"
          type="number"
          value={settings.audit.crawlDepth}
          onChange={handleCrawlDepthChange}
          error={errors['audit.crawlDepth']}
          helperText="Number of levels to crawl (1-10)"
          inputProps={{ min: 1, max: 10 }}
        />

        <div className="form-field">
          <label htmlFor="scan-frequency" className="form-field__label">
            Scan Frequency
          </label>
          <select
            id="scan-frequency"
            value={settings.audit.frequency}
            onChange={handleFrequencyChange}
            className="form-field__input"
          >
            <option value="manual">Manual</option>
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
          </select>
        </div>

        <FormField
          label="Excluded URLs"
          id="excluded-urls"
          type="textarea"
          value={settings.audit.excludedUrls}
          onChange={handleExcludedUrlsChange}
          helperText="One URL per line (optional)"
          placeholder="https://example.com/admin&#10;https://example.com/private"
          inputProps={{ rows: 5 }}
        />
      </div>
    </section>
  );
};

export default AuditSettingsSection;
