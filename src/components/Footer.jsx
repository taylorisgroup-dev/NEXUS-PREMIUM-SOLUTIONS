import { useState, useEffect } from 'react';
import { MapPin, Mail, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSiteContent } from '../services/contentStore';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [logoSrc, setLogoSrc] = useState(getSiteContent()?.media?.logo || "/logos/nexus-premium.jpg");

  useEffect(() => {
    const handleUpdate = () => {
      setLogoSrc(getSiteContent()?.media?.logo || "/logos/nexus-premium.jpg");
    };
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  return (
    <footer className="footer-nexus">
      <div className="container">
        
        <div className="footer-grid">
          <div className="footer-brand-section">
            <Link to="/" className="branding mb-4">
              <img src={logoSrc} alt="Nexus Premium Logo" className="footer-logo" />
              <div className="brand-text">
                <span className="brand-nexus">NEXUS</span>
                <span className="brand-premium">Premium Solutions</span>
              </div>
            </Link>
            <p className="footer-desc">
              Architecte de Transformation, d'Innovation et de Performance des Organisations. <br/>
              Conseil, Digital, Formation, Finance &amp; QVT.
            </p>
            <div className="footer-contact-info text-small">
              <div className="contact-item">
                <MapPin size={14} />
                <span>8 rue Giorné Viard, 54000 Nancy, France</span>
              </div>
              <div className="contact-item">
                <Mail size={14} />
                <a href="mailto:contact@nexuspremium.fr">contact@nexuspremium.fr</a>
              </div>
              <div className="contact-item">
                <Phone size={14} />
                <a href="tel:0753134580">07 53 13 45 80</a>
              </div>
            </div>
          </div>

          <div className="footer-nav-section">
            <h4 className="footer-title">Expertises</h4>
            <ul className="footer-links">
              <li><Link to="/expertises/conseil">NEXUS Premium Consulting</Link></li>
              <li><Link to="/expertises/digital">NEXUS Premium Digital</Link></li>
              <li><Link to="/expertises/academy">NEXUS Premium Academy</Link></li>
              <li><Link to="/expertises/finance">NEXUS Premium Capital</Link></li>
              <li><Link to="/expertises/qvt">NEXUS Premium QVT</Link></li>
            </ul>
          </div>
          
          <div className="footer-nav-section">
            <h4 className="footer-title">Société</h4>
            <ul className="footer-links">
              <li><Link to="/adn">Notre ADN</Link></li>
              <li><Link to="/about">Notre Vision</Link></li>
              <li><Link to="/boutique">Boutique &amp; Tarifs</Link></li>
              <li><Link to="/cases">Résultats</Link></li>
              <li><Link to="/contact">Contact &amp; Consultation</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {currentYear} NEXUS PREMIUM SOLUTIONS — SIRET : 794 579 532 00050 — Siège social : 8 rue Giorné Viard, 54000 Nancy, FRANCE.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Confidentialité</Link>
            <Link to="/terms">CGV</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
