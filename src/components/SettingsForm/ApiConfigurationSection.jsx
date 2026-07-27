import React from 'react';
import FormField from '../FormField';

const ApiConfigurationSection = ({ settings, onUpdate, errors = {} }) => {
  const handleApiKeyChange = (e) => {
    const newSettings = {
      ...settings,
      api: {
        ...settings.api,
        key: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  const handleBaseUrlChange = (e) => {
    const newSettings = {
      ...settings,
      api: {
        ...settings.api,
        baseUrl: e.target.value,
      },
    };
    onUpdate(newSettings);
  };

  return (
    <section className="settings-section">
      <h2 className="settings-section__title">API Configuration</h2>
      <div className="settings-section__content">
        <FormField
          label="API Key"
          id="api-key"
          type="password"
          value={settings.api.key}
          onChange={handleApiKeyChange}
          error={errors['api.key']}
          required
          placeholder="Enter your API key"
        />

        <FormField
          label="API Base URL"
          id="api-base-url"
          type="text"
          value={settings.api.baseUrl}
          onChange={handleBaseUrlChange}
          error={errors['api.baseUrl']}
          helperText="Must start with http:// or https://"
          required
          placeholder="https://api.example.com"
        />
      </div>
    </section>
  );
};

export default ApiConfigurationSection;
