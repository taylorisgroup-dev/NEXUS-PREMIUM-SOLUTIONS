import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { getSiteContent } from '../services/contentStore';
import './Header.css';

export default function Header() {
  const { t, i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [logoSrc, setLogoSrc] = useState(getSiteContent()?.media?.logo || "/logos/nexus-premium.jpg");
  const location = useLocation();

  useEffect(() => {
    const handleUpdate = () => {
      setLogoSrc(getSiteContent()?.media?.logo || "/logos/nexus-premium.jpg");
    };
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.dir = i18n.dir(); // Handle RTL for Arabic
    setActiveDropdown(null);
  };

  const languages = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
    { code: 'es', label: 'ES' },
    { code: 'de', label: 'DE' },
    { code: 'it', label: 'IT' }
  ];

  return (
    <header className="header">
      <div className="container header-container">
        
        {/* BRANDING */}
        <Link to="/home" className="branding" onClick={() => setIsOpen(false)}>
          <img src={logoSrc} alt="Nexus Premium Logo" className="brand-logo" style={{ mixBlendMode: 'multiply' }} />
          <div className="brand-text">
            <span className="brand-nexus">NEXUS</span>
            <span className="brand-premium">Premium Solutions</span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="nav-links">
          <Link to="/home" className={`nav-link ${location.pathname === '/home' ? 'active' : ''}`}>{t('nav.home', 'Accueil')}</Link>
          <Link to="/adn" className={`nav-link ${location.pathname === '/adn' ? 'active' : ''}`}>{t('nav.dna', 'Notre ADN')}</Link>
          <Link to="/packs" className={`nav-link ${location.pathname === '/packs' ? 'active' : ''}`}>{t('nav.packs', 'Packs Métiers')}</Link>
          
          <div 
            className="dropdown"
            onMouseEnter={() => setActiveDropdown('solutions')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="nav-link cursor-pointer">
              {t('nav.expertises', 'Expertises')} <ChevronDown size={14} />
            </span>
            {activeDropdown === 'solutions' && (
              <div className="dropdown-menu">
                <Link to="/expertises/conseil" className="dropdown-item">{t('nav.consulting', 'NEXUS Premium Consulting')}</Link>
                <Link to="/expertises/digital" className="dropdown-item">{t('nav.digital', 'NEXUS Premium Digital')}</Link>
                <Link to="/expertises/academy" className="dropdown-item">{t('nav.academy', 'NEXUS Premium Academy')}</Link>
                <Link to="/expertises/finance" className="dropdown-item">{t('nav.capital', 'NEXUS Premium Capital')}</Link>
                <Link to="/expertises/qvt" className="dropdown-item">{t('nav.qvt', 'NEXUS Premium QVT')}</Link>
              </div>
            )}
          </div>

          <Link to="/diagnostic" className={`nav-link ${location.pathname === '/diagnostic' ? 'active' : ''}`}>{t('nav.diagnostic', 'Diagnostic IHA')}</Link>
          <Link to="/boutique" className={`nav-link ${location.pathname === '/boutique' ? 'active' : ''}`}>{t('nav.store', 'Store')}</Link>
          
          {/* LANGUAGE SELECTOR */}
          <div 
            className="dropdown lang-dropdown"
            onMouseEnter={() => setActiveDropdown('lang')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <span className="nav-link cursor-pointer" style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Globe size={16} /> {i18n.language ? i18n.language.toUpperCase() : 'FR'} <ChevronDown size={14} />
            </span>
            {activeDropdown === 'lang' && (
              <div className="dropdown-menu" style={{ minWidth: '80px', left: '50%', transform: 'translateX(-50%)' }}>
                {languages.map((lng) => (
                  <button 
                    key={lng.code} 
                    className="dropdown-item" 
                    onClick={() => changeLanguage(lng.code)}
                    style={{ textAlign: 'center', background: 'none', border: 'none', width: '100%', cursor: 'pointer', fontFamily: 'inherit' }}
                  >
                    {lng.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link to="/contact" className="btn-nav">
             {t('nav.contact', 'Contact')} <ArrowRight size={16} />
          </Link>
        </nav>

        {/* MOBILE TOGGLE */}
        <button className="mobile-menu-btn" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-content">
            <Link to="/home" className="mobile-link" onClick={toggleMenu}>{t('nav.home', 'Accueil')}</Link>
            <Link to="/adn" className="mobile-link" onClick={toggleMenu}>{t('nav.dna', 'Notre ADN')}</Link>
            <Link to="/packs" className="mobile-link" onClick={toggleMenu}>{t('nav.packs', 'Packs Métiers')}</Link>
            <Link to="/diagnostic" className="mobile-link" onClick={toggleMenu}>{t('nav.diagnostic', 'Diagnostic IHA')}</Link>
            
            <div className="mobile-group">
              <span className="mobile-group-title">{t('nav.expertises', 'Expertises')}</span>
              <Link to="/expertises/conseil" className="mobile-sub-link" onClick={toggleMenu}>{t('nav.consulting', 'NEXUS Premium Consulting')}</Link>
              <Link to="/expertises/digital" className="mobile-sub-link" onClick={toggleMenu}>{t('nav.digital', 'NEXUS Premium Digital')}</Link>
              <Link to="/expertises/academy" className="mobile-sub-link" onClick={toggleMenu}>{t('nav.academy', 'NEXUS Premium Academy')}</Link>
              <Link to="/expertises/finance" className="mobile-sub-link" onClick={toggleMenu}>{t('nav.capital', 'NEXUS Premium Capital')}</Link>
              <Link to="/expertises/qvt" className="mobile-sub-link" onClick={toggleMenu}>{t('nav.qvt', 'NEXUS Premium QVT')}</Link>
            </div>

            <Link to="/boutique" className="mobile-link" onClick={toggleMenu}>{t('nav.store', 'Store')}</Link>
            <Link to="/contact" className="mobile-link highlight" onClick={toggleMenu}>{t('nav.contact', 'Contact')}</Link>
            
            <div className="mobile-lang-selector" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
              {languages.map((lng) => (
                <button 
                  key={lng.code}
                  onClick={() => { changeLanguage(lng.code); toggleMenu(); }}
                  style={{ 
                    background: i18n.language === lng.code ? 'var(--color-red)' : 'transparent', 
                    color: i18n.language === lng.code ? '#fff' : 'var(--color-text)',
                    border: '1px solid var(--color-border)',
                    padding: '0.4rem 0.8rem',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  {lng.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
