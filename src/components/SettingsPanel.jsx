function SettingsPanel({ settings, onToggle }) {
  return (
    <section className="panel settings-panel" aria-labelledby="settings-heading">
      <div className="panel__header">
        <p className="eyebrow">Settings</p>
        <h2 id="settings-heading">Audit preferences</h2>
      </div>
      <label className="settings-toggle">
        <input
          type="checkbox"
          checked={settings.includeMobile}
          onChange={() => onToggle('includeMobile')}
        />
        <span>Include mobile experience checks</span>
      </label>
      <label className="settings-toggle">
        <input
          type="checkbox"
          checked={settings.showTechnicalTips}
          onChange={() => onToggle('showTechnicalTips')}
        />
        <span>Highlight technical SEO recommendations</span>
      </label>
    </section>
  );
}

export default SettingsPanel;
