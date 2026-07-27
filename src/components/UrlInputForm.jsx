function UrlInputForm({ value, onChange, onSubmit, isAnalyzing, error }) {
  return (
    <form className="audit-form" onSubmit={onSubmit} noValidate>
      <div className="form-field">
        <label htmlFor="website-url">Website URL</label>
        <input
          id="website-url"
          name="website-url"
          type="url"
          placeholder="https://example.com"
          value={value}
          onChange={onChange}
          autoComplete="url"
          aria-describedby="url-help url-error"
        />
      </div>
      <button className="primary-button" type="submit" disabled={isAnalyzing}>
        {isAnalyzing ? 'Analyzing…' : 'Analyze Website'}
      </button>
      <p id="url-help" className="helper-text">
        Enter a full HTTP or HTTPS URL to review metadata, structure, and content opportunities.
      </p>
      {error ? (
        <p id="url-error" className="error-text" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

export default UrlInputForm;
