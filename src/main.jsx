import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import './i18n' // Import i18n configuration
import { getSiteContent, applyThemeColors } from './services/contentStore.js'

// Unregister any stale Service Worker from previous sites on localhost (e.g. ATP)
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((regs) => {
    regs.forEach((reg) => reg.unregister());
  });
}

// Purge any stale localStorage data from old projects
if (localStorage.getItem('nexus_version') !== '2.0') {
  localStorage.clear();
  localStorage.setItem('nexus_version', '2.0');
}

try {
  const content = getSiteContent();
  if (content?.theme) {
    applyThemeColors(content.theme);
  }
} catch (e) {
  console.error("Initialization error:", e);
}

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("React Error caught by boundary:", error, errorInfo);
  }
  handleReset = () => {
    localStorage.clear();
    window.location.reload();
  };
  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0a0a0a',
          color: '#ffffff',
          fontFamily: 'sans-serif',
          padding: '2rem',
          textAlign: 'center'
        }}>
          <h1 style={{ fontSize: '2rem', color: '#e53e3e', marginBottom: '1rem' }}>
            NEXUS Premium Solutions
          </h1>
          <p style={{ maxWidth: '600px', color: '#a0aec0', marginBottom: '2rem', lineHeight: '1.6' }}>
            Un ancien cache ou une donnée résiduelle empêchait l'affichage. Cliquez ci-dessous pour réinitialiser proprement et lancer le site :
          </p>
          <button
            onClick={this.handleReset}
            style={{
              padding: '0.8rem 2rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              background: '#7c0000',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            Réinitialiser et afficher le site
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
)

