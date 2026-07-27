import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { getSettings, saveSettings, clearSettings } from '../utils/storage';

describe('Storage Utils', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('saveSettings', () => {
    it('should save settings to localStorage', () => {
      const settings = {
        api: { key: 'test-key', baseUrl: 'https://api.test.com' },
        preferences: { theme: 'dark' },
      };

      const result = saveSettings(settings);
      expect(result).toBe(true);

      const saved = JSON.parse(localStorage.getItem('audit_dashboard_settings'));
      expect(saved).toEqual(settings);
    });

    it('should return true on successful save', () => {
      const result = saveSettings({ test: 'data' });
      expect(result).toBe(true);
    });
  });

  describe('getSettings', () => {
    it('should retrieve settings from localStorage', () => {
      const settings = { api: { key: 'test' } };
      localStorage.setItem('audit_dashboard_settings', JSON.stringify(settings));

      const retrieved = getSettings();
      expect(retrieved).toEqual(settings);
    });

    it('should return empty object if no settings exist', () => {
      const retrieved = getSettings();
      expect(retrieved).toEqual({});
    });

    it('should handle corrupted data gracefully', () => {
      localStorage.setItem('audit_dashboard_settings', 'invalid json');

      const retrieved = getSettings();
      expect(retrieved).toEqual({});
    });
  });

  describe('clearSettings', () => {
    it('should remove settings from localStorage', () => {
      localStorage.setItem('audit_dashboard_settings', JSON.stringify({ test: 'data' }));

      clearSettings();

      expect(localStorage.getItem('audit_dashboard_settings')).toBe(null);
    });

    it('should return true on successful clear', () => {
      const result = clearSettings();
      expect(result).toBe(true);
    });
  });
});
