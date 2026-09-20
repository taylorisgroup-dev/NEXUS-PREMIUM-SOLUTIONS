import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './Portal.css';

export default function Portal() {
  return (
    <div className="portal-container">
      {/* Background Video / Elements as in original NEXUS */}
      <div className="portal-background">
        <div className="portal-overlay"></div>
      </div>
      
      <div className="portal-content">
        <h1 className="portal-title">NEXUS</h1>
        <p className="portal-subtitle">Premium Solutions</p>
        
        <div className="portal-dna">
          <p>L'Intelligence Hybride Arborythmique</p>
          <div className="iha-badge">IH + IA = IHA</div>
        </div>
        
        <Link to="/home" className="portal-enter-btn">
          Pénétrer l'Écosystème <ArrowRight size={20} />
        </Link>
      </div>

      <div className="portal-footer">
        <p>© {new Date().getFullYear()} NEXUS Premium Solutions. Tous droits réservés.</p>
      </div>
    </div>
  );
}
