# Settings Form Documentation

## Overview

The Settings Form is a comprehensive React component that allows users to configure their SEO Audit Dashboard with three main categories:

1. **API Configuration** - Set up API credentials and endpoints
2. **User Preferences** - Customize theme, language, and notifications
3. **Audit Settings** - Configure crawl depth, scan frequency, and excluded URLs

## Features

### ✨ Key Features

- **Tab-based Navigation**: Easy switching between API, Preferences, and Audit settings
- **Form Validation**: Input validation for API keys and URLs
- **Local Storage Integration**: Automatically saves settings to browser storage
- **Backend API Support**: Integrates with backend API for persistent storage
- **Success Notifications**: Real-time feedback when settings are saved
- **Reset to Defaults**: Easy way to restore default settings
- **Responsive Design**: Mobile-friendly interface that adapts to all screen sizes
- **Real-time Configuration Summary**: Shows current audit settings at a glance

## Project Structure

```
src/
├── components/
│   ├── SettingsForm.js              # Main container component
│   └── sections/
│       ├── ApiConfiguration.js      # API settings
│       ├── UserPreferences.js        # User preference settings
│       └── AuditSettings.js          # Audit configuration
├── context/
│   └── SettingsContext.js            # React Context for state management
├── styles/
│   ├── SettingsForm.css              # Main form styles
│   ├── FormSection.css               # Form component styles
│   └── App.css                       # App-level styles
├── App.js                            # Root component
└── index.js                          # Entry point

public/
└── index.html                        # HTML template
```

## Component Details

### SettingsContext

Manages global settings state and provides methods to update and save settings.

**Provider Props:**
- `children` - React components to wrap with the context

**Context Value:**
```javascript
{
  settings: {
    apiKey: string,
    apiBaseUrl: string,
    theme: 'light' | 'dark' | 'auto',
    notificationsEnabled: boolean,
    language: string,
    crawlDepth: number (1-10),
    scanFrequency: 'manual' | 'daily' | 'weekly' | 'monthly',
    excludedUrls: string
  },
  updateSettings: (newSettings) => void,
  saveSettings: () => Promise<boolean>,
  resetSettings: () => void,
  saved: boolean
}
```

### SettingsForm

Main form component that manages tabs and renders appropriate sections.

**Features:**
- Tab switching between three settings categories
- Success message display
- Save and Reset buttons
- Handles form submissions

### ApiConfiguration

Configures API credentials and endpoints.

**Fields:**
- **API Key** (required, password input) - Your API key for authentication
- **API Base URL** (required, URL input) - The base endpoint for API calls

### UserPreferences

Customizes user experience settings.

**Fields:**
- **Theme** (select) - Light, Dark, or Auto (system default)
- **Language** (select) - English, Spanish, French, German, or Japanese
- **Enable Notifications** (checkbox) - Toggle notification preferences

### AuditSettings

Configures how website audits are performed.

**Fields:**
- **Crawl Depth** (number input, 1-10) - Maximum pages to crawl per audit
- **Scan Frequency** (select) - Manual, Daily, Weekly, or Monthly
- **Excluded URLs** (textarea) - URL patterns to exclude from audits (one per line)

**Configuration Summary:**
Shows real-time display of current audit configuration.

## Usage

### Basic Setup

```javascript
import { SettingsProvider } from './context/SettingsContext';
import SettingsForm from './components/SettingsForm';

function App() {
  return (
    <SettingsProvider>
      <SettingsForm />
    </SettingsProvider>
  );
}

export default App;
```

### Using Settings in Components

```javascript
import { useSettings } from './context/SettingsContext';

function MyComponent() {
  const { settings, updateSettings, saveSettings } = useSettings();

  const handleChange = () => {
    updateSettings({
      ...settings,
      crawlDepth: 5
    });
  };

  return (
    <button onClick={handleChange}>
      Update Crawl Depth
    </button>
  );
}
```

## Data Persistence

### Local Storage

Settings are automatically saved to browser's localStorage under the key `auditDashboardSettings`.

### Backend API

When saving, the form also sends settings to `/api/settings` endpoint:

```javascript
POST /api/settings
Content-Type: application/json

{
  "apiKey": "...",
  "apiBaseUrl": "...",
  "theme": "light",
  "notificationsEnabled": true,
  "language": "en",
  "crawlDepth": 3,
  "scanFrequency": "weekly",
  "excludedUrls": "/admin\n/private"
}
```

## Styling

The form uses a clean, modern design with:

- **Color Scheme**: Blue (#0066cc) primary color with neutral grays
- **Typography**: System font stack for optimal readability
- **Spacing**: Consistent padding and margins throughout
- **Responsive Breakpoint**: 768px for mobile optimization

### CSS Classes

**Main Container:**
- `.settings-form-container` - Main wrapper
- `.settings-header` - Header section
- `.settings-tabs` - Tab navigation
- `.settings-content` - Content area
- `.settings-actions` - Button area

**Form Elements:**
- `.form-group` - Individual form field wrapper
- `.form-input` - Text input
- `.form-select` - Select dropdown
- `.form-textarea` - Textarea
- `.form-checkbox` - Checkbox wrapper
- `.form-hint` - Helper text

**Info & Status:**
- `.info-box` - Information boxes
- `.success-message` - Success notification
- `.settings-summary` - Configuration summary

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm start
```

Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

Builds the app for production in the `build` folder.

## Environment Variables

Create a `.env` file in the project root (not committed):

```env
REACT_APP_API_BASE_URL=https://your-api.com
REACT_APP_API_KEY=your-api-key
```

**Note:** Do not commit `.env` files. They should be added to `.gitignore`.

## Form Validation

The form includes basic HTML5 validation:

- **API Key**: Required field
- **API Base URL**: Required, must be valid URL format
- **Crawl Depth**: Required, min 1, max 10
- **Required fields**: Marked with `*` in the UI

## Accessibility

- All form inputs have associated labels
- Keyboard navigation support
- Proper focus management
- Semantic HTML structure
- ARIA hints and descriptions where needed

## Common Integration Points

### Connecting to Your API

Update the `saveSettings` method in `SettingsContext.js`:

```javascript
const response = await fetch('/api/settings', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${settings.apiKey}`
  },
  body: JSON.stringify(settings),
});
```

### Theme Implementation

Use settings to apply theme:

```javascript
useEffect(() => {
  document.documentElement.setAttribute('data-theme', settings.theme);
}, [settings.theme]);
```

### Language Implementation

Use settings with i18n library:

```javascript
import i18n from 'i18next';

useEffect(() => {
  i18n.changeLanguage(settings.language);
}, [settings.language]);
```

## Future Enhancements

- [ ] Add form validation messages
- [ ] Implement password strength indicator for API keys
- [ ] Add settings import/export functionality
- [ ] Add audit schedule preview
- [ ] Add API connection test button
- [ ] Implement settings versioning/history
- [ ] Add role-based access control
- [ ] Add settings search/filter

## Troubleshooting

### Settings not saving?

1. Check browser console for errors
2. Verify backend API is running
3. Check network tab for failed requests
4. Ensure localStorage is enabled

### Form not updating?

1. Verify `SettingsProvider` wraps your app
2. Check that `useSettings` hook is called within provider scope
3. Ensure no console errors

### Styling issues?

1. Check CSS files are imported
2. Verify no CSS conflicts with global styles
3. Clear browser cache

## Contributing

When modifying the settings form:

1. Follow existing code style
2. Update this documentation if changing functionality
3. Test on mobile devices
4. Ensure accessibility standards are met
5. Follow the Conventional Commits convention

## License

See LICENSE file in the project root.
