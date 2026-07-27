import { useState } from 'react';
import UrlInputForm from './components/UrlInputForm';
import SeoScoreCard from './components/SeoScoreCard';
import IssueList from './components/IssueList';
import RecommendationsList from './components/RecommendationsList';
import SettingsPanel from './components/SettingsPanel';
import './styles.css';
const initialSettings = {
  includeMobile: true,
  showTechnicalTips: true
};

function createMockAnalysis(url, settings) {
  const parsedUrl = new URL(url);
  const hostname = parsedUrl.hostname.replace(/^www\./, '');
  const baseScore = 78;
  const score = Math.min(100, Math.max(58, baseScore + (settings.includeMobile ? 5 : -3) + (settings.showTechnicalTips ? 3 : -2) + (hostname.length % 5)));

  const issues = [
    {
      id: 'title-tags',
      severity: 'High',
      title: 'Title tags are too repetitive',
      description: 'Several key pages reuse the same title tag, which weakens the page-specific relevance for search engines.',
      impact: 'Reduced clarity for search intent and deeper ranking signals.'
    },
    {
      id: 'schema',
      severity: 'Medium',
      title: 'Structured data is incomplete',
      description: 'Product and article markup is present, but FAQs and breadcrumb data are missing from the template.',
      impact: 'Less rich result eligibility and weaker content understanding.'
    },
    {
      id: 'image-alt',
      severity: 'Low',
      title: 'Some images need better alt text',
      description: 'A handful of images use generic alt descriptions that do not reflect the surrounding content.',
      impact: 'Lower accessibility quality and less contextual relevance.'
    }
  ];

  if (settings.includeMobile) {
    issues.unshift({
      id: 'mobile-speed',
      severity: 'Critical',
      title: 'Mobile page speed is below target',
      description: 'The core template is loading large hero images and scripts that slow the mobile experience.',
      impact: 'Higher bounce rates and weaker rankings on mobile search results.'
    });
  }

  const recommendations = [
    {
      id: 'meta',
      title: 'Craft unique title tags for each section',
      description: 'Write distinct title tags that reflect the page intent, target keyword, and primary benefit.',
      priority: 'High'
    },
    {
      id: 'schema',
      title: 'Expand structured data coverage',
      description: 'Add FAQ, breadcrumb, and article markup to improve search engine comprehension and result presentation.',
      priority: 'Medium'
    },
    {
      id: 'media',
      title: 'Optimize media for faster loading',
      description: 'Compress hero images and defer noncritical scripts to increase mobile performance.',
      priority: 'High'
    }
  ];

  if (settings.showTechnicalTips) {
    recommendations.push({
      id: 'robots',
      title: 'Reference the sitemap in robots.txt',
      description: 'Make sure the sitemap is discoverable from the crawl directives to help discovery across important pages.',
      priority: 'Medium'
    });
  }

  return {
    score,
    summary: `${hostname} looks strong overall, but the audit points to a few clear opportunities to improve search visibility and engagement.`,
    issues,
    recommendations
  };
}

function App() {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [settings, setSettings] = useState(initialSettings);

  function handleSubmit(event) {
    event.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setError('Please enter a website URL.');
      setAnalysis(null);
      return;
    }

    let parsedUrl;
    try {
      parsedUrl = new URL(trimmedUrl);
    } catch {
      setError('Please enter a valid HTTP or HTTPS URL.');
      setAnalysis(null);
      return;
    }

    if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
      setError('Only HTTP and HTTPS URLs are supported.');
      setAnalysis(null);
      return;
    }

    setError('');
    setIsAnalyzing(true);

    window.setTimeout(() => {
      setAnalysis(createMockAnalysis(trimmedUrl, settings));
      setIsAnalyzing(false);
    }, 700);
  }

  function handleSettingsToggle(settingKey) {
    setSettings((currentSettings) => ({
      ...currentSettings,
      [settingKey]: !currentSettings[settingKey]
    }));
  }

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">AI-powered SEO audit dashboard</p>
          <h1>Analyze a website and get fast, practical SEO insights.</h1>
          <p className="hero-copy">
            Review an SEO score, inspect issue clusters by severity, and receive recommendations that are easy to act on.
          </p>
        </div>
      </header>

      <main className="dashboard-grid">
        <section className="dashboard-column dashboard-column--main">
          <UrlInputForm
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            onSubmit={handleSubmit}
            isAnalyzing={isAnalyzing}
            error={error}
          />

          <section className="results-section" aria-live="polite">
            {analysis ? (
              <>
                <SeoScoreCard score={analysis.score} summary={analysis.summary} />
                <div className="results-grid">
                  <IssueList issues={analysis.issues} />
                  <RecommendationsList recommendations={analysis.recommendations} />
                </div>
              </>
            ) : (
              <div className="empty-state panel">
                <h2>Ready for a review</h2>
                <p>Enter a URL to generate a mock SEO report that highlights the most important opportunities.</p>
              </div>
            )}
          </section>
        </section>

        <aside className="dashboard-column dashboard-column--sidebar">
          <SettingsPanel settings={settings} onToggle={handleSettingsToggle} />
        </aside>
      </main>
    </div>
  );
}

export default App;
