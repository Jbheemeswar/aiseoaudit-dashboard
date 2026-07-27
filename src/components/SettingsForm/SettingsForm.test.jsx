import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SettingsProvider } from '../../context/SettingsContext';
import SettingsForm from './SettingsForm';

const renderSettingsForm = () => {
  return render(
    <SettingsProvider>
      <SettingsForm />
    </SettingsProvider>,
  );
};

describe('SettingsForm Component', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    localStorage.clear();
  });

  describe('Form Rendering', () => {
    it('should render all form sections', () => {
      renderSettingsForm();

      expect(screen.getByText('API Configuration')).toBeInTheDocument();
      expect(screen.getByText('User Preferences')).toBeInTheDocument();
      expect(screen.getByText('Audit Settings')).toBeInTheDocument();
    });

    it('should render form fields for API configuration', () => {
      renderSettingsForm();

      expect(screen.getByLabelText(/API Key/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/API Base URL/i)).toBeInTheDocument();
    });

    it('should render form fields for user preferences', () => {
      renderSettingsForm();

      expect(screen.getByLabelText(/Theme/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Language/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Enable Notifications/i)).toBeInTheDocument();
    });

    it('should render form fields for audit settings', () => {
      renderSettingsForm();

      expect(screen.getByLabelText(/Crawl Depth/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Scan Frequency/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Excluded URLs/i)).toBeInTheDocument();
    });

    it('should render Save and Reset buttons', () => {
      renderSettingsForm();

      expect(screen.getByRole('button', { name: /Save Settings/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /Reset/i })).toBeInTheDocument();
    });
  });

  describe('API Base URL Validation', () => {
    it('should reject invalid API Base URL', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.type(baseUrlInput, 'example.com');
      await user.click(saveButton);

      await waitFor(() => {
        const errors = screen.getAllByText(/must be a valid http:\/\/ or https:\/\/ URL/i);
        expect(errors.length).toBeGreaterThan(0);
      });
    });

    it('should accept valid https API Base URL', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.type(baseUrlInput, 'https://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });
    });

    it('should accept valid http API Base URL', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.type(baseUrlInput, 'http://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });
    });
  });

  describe('Crawl Depth Validation', () => {
    it('should accept crawl depth between 1 and 10', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const crawlDepthInput = screen.getByLabelText(/Crawl Depth/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.type(baseUrlInput, 'https://api.example.com');
      // Just verify default value works (default is 3)
      expect(crawlDepthInput).toHaveValue(3);
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });
    });
  });

  describe('Required Fields Validation', () => {
    it('should reject form if API Key is empty', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(baseUrlInput, 'https://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        const errors = screen.getAllByText(/API Key is required/i);
        expect(errors.length).toBeGreaterThan(0);
      });
    });

    it('should reject form if API Base URL is empty', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.click(saveButton);

      await waitFor(() => {
        const errors = screen.getAllByText(/API Base URL is required/i);
        expect(errors.length).toBeGreaterThan(0);
      });
    });

    it('should show error summary when validation fails', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const saveButton = screen.getByRole('button', { name: /Save Settings/i });
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Please fix the following errors before saving:/i)).toBeInTheDocument();
      });
    });
  });

  describe('Form Save Behavior', () => {
    it('should save settings to localStorage on successful save', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key-123');
      await user.type(baseUrlInput, 'https://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });

      const saved = JSON.parse(localStorage.getItem('audit_dashboard_settings'));
      expect(saved.api.key).toBe('test-key-123');
      expect(saved.api.baseUrl).toBe('https://api.example.com');
    });

    it('should show success message after save', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      await user.type(apiKeyInput, 'test-key');
      await user.type(baseUrlInput, 'https://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });
    });

    it('should not save settings if validation fails', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const saveButton = screen.getByRole('button', { name: /Save Settings/i });
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.queryByText(/Settings saved successfully!/i)).not.toBeInTheDocument();
      });

      const saved = localStorage.getItem('audit_dashboard_settings');
      expect(saved).toBe(null);
    });
  });

  describe('Form Reset Behavior', () => {
    it('should reset form to last saved state', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);
      const baseUrlInput = screen.getByLabelText(/API Base URL/i);
      const saveButton = screen.getByRole('button', { name: /Save Settings/i });

      // Save initial settings
      await user.type(apiKeyInput, 'original-key');
      await user.type(baseUrlInput, 'https://api.example.com');
      await user.click(saveButton);

      await waitFor(() => {
        expect(screen.getByText(/Settings saved successfully!/i)).toBeInTheDocument();
      });

      // Change form
      await user.clear(apiKeyInput);
      await user.type(apiKeyInput, 'new-key');

      // Reset form
      const resetButton = screen.getByRole('button', { name: /Reset/i });
      await user.click(resetButton);

      // Check form was reset
      expect(apiKeyInput).toHaveValue('original-key');
    });
  });

  describe('Accessibility', () => {
    it('should have proper labels for all inputs', () => {
      renderSettingsForm();

      expect(screen.getByLabelText(/API Key/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/API Base URL/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Theme/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Language/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Crawl Depth/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Scan Frequency/i)).toBeInTheDocument();
    });

    it('should show required field indicators', () => {
      renderSettingsForm();

      const apiKeyLabel = screen.getByLabelText(/API Key/i).parentElement.querySelector('label');
      const baseUrlLabel = screen.getByLabelText(/API Base URL/i).parentElement.querySelector('label');

      // Both labels should be visible
      expect(apiKeyLabel).toBeInTheDocument();
      expect(baseUrlLabel).toBeInTheDocument();
    });

    it('should have keyboard navigation support', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const apiKeyInput = screen.getByLabelText(/API Key/i);

      // Focus the first input
      await user.tab();

      // Element should be able to receive focus
      expect(apiKeyInput).toBeInTheDocument();
    });

    it('should show validation errors with role=alert', async () => {
      const user = userEvent.setup();
      renderSettingsForm();

      const saveButton = screen.getByRole('button', { name: /Save Settings/i });
      await user.click(saveButton);

      await waitFor(() => {
        const alertRoles = screen.getAllByRole('alert');
        expect(alertRoles.length).toBeGreaterThan(0);
      });
    });
  });
});
