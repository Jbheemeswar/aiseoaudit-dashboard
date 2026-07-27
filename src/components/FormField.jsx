import React from 'react';
import './styles/FormField.css';

/**
 * FormField component provides consistent label, input, and error message styling
 */
const FormField = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  helperText,
  required = false,
  placeholder,
  disabled = false,
  inputProps = {},
}) => {
  return (
    <div className="form-field">
      <label htmlFor={id} className="form-field__label">
        {label}
        {required && <span className="form-field__required" aria-label="required">*</span>}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={id}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-field__input form-field__textarea ${error ? 'form-field__input--error' : ''}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          {...inputProps}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          className={`form-field__input ${error ? 'form-field__input--error' : ''}`}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
          {...inputProps}
        />
      )}
      {error && (
        <div id={`${id}-error`} className="form-field__error" role="alert">
          {error}
        </div>
      )}
      {helperText && !error && (
        <div id={`${id}-helper`} className="form-field__helper">
          {helperText}
        </div>
      )}
    </div>
  );
};

export default FormField;
