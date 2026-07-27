const SETTINGS_KEY = 'audit_dashboard_settings';

/**
 * Gets saved settings from localStorage
 * @returns {Object} - Parsed settings or empty object
 */
export const getSettings = () => {
  try {
    const saved = localStorage.getItem(SETTINGS_KEY);
    return saved ? JSON.parse(saved) : {};
  } catch {
    return {};
  }
};

/**
 * Saves settings to localStorage
 * @param {Object} settings - Settings object to save
 * @returns {boolean} - True if successful, false otherwise
 */
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    return true;
  } catch {
    return false;
  }
};

/**
 * Clears all saved settings
 * @returns {boolean} - True if successful, false otherwise
 */
export const clearSettings = () => {
  try {
    localStorage.removeItem(SETTINGS_KEY);
    return true;
  } catch {
    return false;
  }
};
