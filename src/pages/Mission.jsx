import { Link } from 'react-router-dom';
import { Target, Zap, TrendingUp, Shield, ArrowRight } from 'lucide-react';
import './PageDefaults.css';

export default function Mission() {
  return (
    <div className="page-container">
      
      {/* BANNER */}
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Sens & Engagement</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>Notre Mission</strong></h1>
            <p className="text-lead" style={{color:'rgba(255,255,255,0.8)'}}>
               Augmenter l'intelligence opérationnelle des entreprises par l'hybridation.
            </p>
         </div>
      </section>

      {/* CORE MISSION */}
      <section className="section bg-white text-center">
         <div className="container">
            <h2 className="heading-l" style={{marginBottom: '1rem'}}>Ce que nous Bâtissons</h2>
            <p className="text-lead mx-auto mb-5" style={{ maxWidth: '800px' }}>
               NEXUS Premium Solutions ne vend pas de simples prestations. Nous concevons des <strong>architectures de performance intelligentes</strong> pour que les organisations atteignent une croissance asymétrique et durable.
            </p>

            <div className="grid-2 text-left">
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-black)' }}>
                  <Target size={32} style={{ color: 'var(--color-black)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-2">Augmenter la Pensée</h3>
                  <p className="text-small" style={{ color: '#666' }}>Vision stratégique décuplée par le diagnostic IHA et le discernement humain épuré.</p>
               </div>
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-red)' }}>
                  <Zap size={32} style={{ color: 'var(--color-red)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-2">Accélérer l'Exécution</h3>
                  <p className="text-small" style={{ color: '#666' }}>Processus automatisés et outils technologiques haute performance pour une efficacité chirurgicale.</p>
               </div>
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-black)' }}>
                  <Shield size={32} style={{ color: 'var(--color-black)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-2">Sanctuariser la Valeur</h3>
                  <p className="text-small" style={{ color: '#666' }}>Protection des actifs, souveraineté des données et ingénierie financière de défense.</p>
               </div>
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-red)' }}>
                  <TrendingUp size={32} style={{ color: 'var(--color-red)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-2">Scaler l'Expertise</h3>
                  <p className="text-small" style={{ color: '#666' }}>Encodage du savoir-faire pour une transmission automatique et une croissance sans friction.</p>
               </div>
            </div>
         </div>
      </section>

      {/* DEFINITION */}
      <section className="section bg-light">
         <div className="container">
            <div className="grid-2 align-center">
               <div>
                  <span className="accent-title">ADN</span>
                  <h2 className="heading-l mb-4">Un Cabinet d'Ingénierie Hybride</h2>
                  <p className="text-lead mb-4">
                     NEXUS Premium n'est ni une simple agence, ni un cabinet classique. Nous sommes le lien entre tous les leviers de la performance.
                  </p>
                  <ul className="list-expert" style={{ paddingLeft: '1rem' }}>
                    <li style={{ marginBottom: '0.5rem' }}>• Expertise Premium Transversale</li>
                    <li style={{ marginBottom: '0.5rem' }}>• Focus ROI et Pricing Power</li>
                    <li style={{ marginBottom: '0.5rem' }}>• Hybridation IH + IA Native</li>
                    <li style={{ marginBottom: '0.5rem' }}>• Souveraineté Totale du Client</li>
                  </ul>
               </div>
               <div style={{ background: 'var(--color-black)', color: 'var(--color-white)', padding: '3rem', borderRadius: '8px' }}>
                  <p className="text-lead" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.9)' }}>
                     "NEXUS Premium Solutions redéfinit l'excellence opérationnelle en fusionnant structure et algorithme au service de l'ambition humaine."
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="section text-center" style={{ background: 'var(--color-red)', color: 'var(--color-white)' }}>
         <div className="container">
            <h2 className="heading-l text-white mb-4">Prêt à rejoindre l'Élite Augmentée ?</h2>
            <Link to="/contact" className="btn" style={{ background: 'var(--color-white)', color: 'var(--color-red)' }}>
               Lancer l'Audit Mission <ArrowRight size={20} />
            </Link>
         </div>
      </section>

    </div>
  );
}
