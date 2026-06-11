import { useState, useEffect } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';

interface HealthResponse {
  status: string;
  uptime: number;
  timestamp: string;
  message: string;
}

function App() {
  const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'error'>(
    'checking'
  );
  const [healthData, setHealthData] = useState<HealthResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(0);

  const checkBackend = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/health');
      if (res.ok) {
        const data = await res.json();
        setHealthData(data);
        setBackendStatus('connected');
      } else {
        setBackendStatus('error');
      }
    } catch (err) {
      console.error('Failed to fetch backend health:', err);
      setBackendStatus('error');
      setHealthData(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkBackend();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-group">
          <img src={viteLogo} className="logo vite" alt="Vite logo" />
          <span className="logo-plus">+</span>
          <img src={reactLogo} className="logo react" alt="React logo" />
        </div>
        <h1>Developer Console</h1>
        <p className="subtitle">
          Your production-ready TypeScript monorepo is fully configured and ready.
        </p>
      </header>

      <main className="app-main">
        {/* Status Grid */}
        <section className="status-grid">
          <div className="card status-card">
            <h3>Backend Connectivity</h3>
            <div className="status-indicator-container">
              <span className={`status-dot ${backendStatus}`}></span>
              <span className="status-text">
                {backendStatus === 'checking' && 'Checking status...'}
                {backendStatus === 'connected' && 'Connected to Express Server'}
                {backendStatus === 'error' && 'Disconnected (Start backend server)'}
              </span>
            </div>
            {healthData && (
              <div className="health-details">
                <p>
                  <strong>Status:</strong> {healthData.status}
                </p>
                <p>
                  <strong>Message:</strong> {healthData.message}
                </p>
                <p>
                  <strong>Uptime:</strong> {Math.round(healthData.uptime)}s
                </p>
                <p>
                  <strong>Time:</strong> {new Date(healthData.timestamp).toLocaleTimeString()}
                </p>
              </div>
            )}
            <button className="btn btn-primary" onClick={checkBackend} disabled={loading}>
              {loading ? 'Fetching...' : 'Recheck Connection'}
            </button>
          </div>

          <div className="card counter-card">
            <h3>Interactive Test Counter</h3>
            <p className="description">Verify frontend reactivity and state updates.</p>
            <div className="counter-display">{count}</div>
            <button className="btn btn-secondary" onClick={() => setCount(count + 1)}>
              Increment Count
            </button>
          </div>
        </section>

        {/* Features Details */}
        <section className="features-section">
          <h2>Monorepo Toolchain</h2>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🛡️</div>
              <h4>TypeScript</h4>
              <p>
                Type safety configured across client and server with extended workspace configs.
              </p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">✨</div>
              <h4>ESLint v9</h4>
              <p>Modern flat config at the project root ensures uniform quality standards.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💅</div>
              <h4>Prettier</h4>
              <p>Opinionated code formatter integrated directly into workspace workflows.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🐶</div>
              <h4>Husky & lint-staged</h4>
              <p>Pre-commit hooks automatically format and lint changed files before commits.</p>
            </div>
          </div>
        </section>

        {/* Next Steps Guide */}
        <section className="guide-section">
          <h2>Getting Started</h2>
          <div className="code-block">
            <div className="code-header">
              <span>Run command from monorepo root</span>
            </div>
            <pre>
              <code>
                {`# Start both frontend & backend concurrently
npm run dev

# Or start individually
npm run dev --workspace=frontend
npm run dev --workspace=backend

# Build the entire application
npm run build

# Run lint checks
npm run lint

# Format all files
npm run format`}
              </code>
            </pre>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <p>Production Monorepo Template &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default App;
