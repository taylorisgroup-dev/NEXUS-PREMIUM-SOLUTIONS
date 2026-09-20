import { Briefcase, Shield, TrendingUp, PiggyBank, ArrowRight, Building } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PageDefaults.css';

import { useState, useEffect } from 'react';
import { getSiteContent } from '../services/contentStore';

export default function Patrimoine() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => setSiteData(getSiteContent());
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const videoSrc = siteData?.media?.subsidiaryVideos?.capital || "";

  return (
    <div className="page-container" style={{ '--current-theme': 'var(--theme-patrimoine)', '--current-theme-dark': 'var(--theme-patrimoine-dark)' }}>
      
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Ingénierie Financière, Patrimoniale & Assurantielle</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>NEXUS Premium</strong> Capital</h1>
            <p className="text-lead text-shadow" style={{color:'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
              Libérer la capacité financière. Sécuriser l'outil de travail. Optimiser le patrimoine.
            </p>
            {videoSrc && (
               <div className="nexus-video-showcase">
                 <div className="nexus-video-frame">
                   <video src={videoSrc} controls autoPlay loop muted playsInline></video>
                 </div>
               </div>
            )}
         </div>
      </section>

      <section className="section bg-white text-center">
         <div className="container">
            <p className="text-lead" style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
               Notre doctrine repose sur la <strong>Symétrie des Intérêts</strong>. Nous analysons la structure patrimoniale personnelle du dirigeant et la structure financière de son entreprise comme un seul et même écosystème interdépendant. Le financement n'est plus une contrainte ; c'est le point d'entrée stratégique de l'excellence opérationnelle.
            </p>
         </div>
      </section>

      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--current-theme)' }}>Catalogue Technique</span>
               <h2 className="heading-l">Nos Pôles d'Ingénierie</h2>
            </div>
            
            <div className="grid-3">
                {/* Pôle 1 */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-patrimoine)' }}>
                   <Briefcase size={32} style={{ color: 'var(--theme-patrimoine)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Financement & Dette</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Audit de capacité de financement, restructuration (réduction WACC) et déblocage de budgets d'investissements.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Audit Diagnostic :</strong> 1 500 € à 3 000 € HT</li>
                     <li><strong>Honoraires de Succès :</strong> 1,5 % à 3 % du montant net financé.</li>
                   </ul>
                </div>

                {/* Pôle 2 */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-patrimoine)' }}>
                   <Shield size={32} style={{ color: 'var(--theme-patrimoine)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Couverture Assurantielle</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Volet Professionnel (Homme Clé, RC Pro), Collectif (prévoyance) et Personnel (bunker patrimonial).</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Forfait Ingénierie :</strong> 900 € à 2 500 € HT</li>
                     <li><strong>Rémunération :</strong> Commissions réglementées (transparence DDIA/ACPR).</li>
                   </ul>
                </div>

                {/* Pôle 3 */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-patrimoine)' }}>
                   <TrendingUp size={32} style={{ color: 'var(--theme-patrimoine)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Optimisation de l'Épargne</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Arbitrage des encours existants, ingénierie de Holding (SPFPL, pacte Dutreil), LBO et transmission.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Forfait Suivi CGP :</strong> 2 500 € à 5 000 € HT / an</li>
                     <li><strong>Mandat de gestion :</strong> 0,5 % à 1 % des actifs sous gestion.</li>
                   </ul>
                </div>
            </div>
         </div>
      </section>

      {/* Synergies effect */}
      <section className="section bg-white">
         <div className="container">
            <div className="grid-2 align-center">
               <div>
                  <span className="accent-title" style={{ color: 'var(--theme-patrimoine)' }}>Le "NEXUS Effect"</span>
                  <h2 className="heading-l mb-4">La Clause de Synergie Opérationnelle</h2>
                  <p className="text-lead" style={{ marginBottom: '1.5rem' }}>
                    Le client reconnaît que l'objectif premier du déblocage de capacité de financement par <strong>NEXUS Premium Capital</strong> est d'alimenter la transformation structurelle de son entreprise.
                  </p>
                  <p style={{ fontSize: '1rem', color: '#555' }}>
                    Les fonds débloqués sont prioritairement fléchés vers les prestations de nos filiales Consulting (structuration), Digital (automatisation) et Academy (montée en compétence). Cette boucle vertueuse est la garantie ultime de retour sur investissement.
                  </p>
               </div>
               <div className="feature-image-wrapper">
                  <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=800&q=80" alt="NEXUS Premium Capital Synergies" />
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 0', background: 'var(--color-black)', color: '#fff', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l text-white" style={{marginBottom: '1.5rem'}}>Débloquez votre potentiel financier</h2>
            <Link to="/contact" className="btn" style={{ background: 'var(--theme-patrimoine)' }}>
               Audit Financier & Patrimonial <ArrowRight size={18} />
            </Link>
         </div>
      </section>
    </div>
  );
}
