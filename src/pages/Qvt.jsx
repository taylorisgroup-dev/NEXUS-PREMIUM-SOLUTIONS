import { HeartPulse, BrainCircuit, Users, BarChart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PageDefaults.css';

import { useState, useEffect } from 'react';
import { getSiteContent } from '../services/contentStore';

export default function Qvt() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => setSiteData(getSiteContent());
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const videoSrc = siteData?.media?.subsidiaryVideos?.qvt || "";

  return (
    <div className="page-container" style={{ '--current-theme': '#00a896', '--current-theme-dark': '#007f71' }}>
      
      <section className="page-banner" style={{ background: 'linear-gradient(135deg, #0a0a0a, #00a896)' }}>
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Écosystème de Performance Humaine</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>NEXUS Premium</strong> QVT</h1>
            <p className="text-lead text-shadow" style={{color:'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
              La Qualité de Vie au Travail comme levier stratégique mesurable et scalable.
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
               NEXUS Premium QVT rejette catégoriquement la vision réductrice de la QVT comme une simple dépense de confort. Nous considérons le collaborateur comme un actif de haute performance, dont le capital cognitif, émotionnel et physique doit être préservé, optimisé et régénéré avec la même rigueur qu'une infrastructure technologique.
            </p>
         </div>
      </section>

      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--current-theme)' }}>Notre Déploiement</span>
               <h2 className="heading-l">4 Pôles d'Excellence Humaine</h2>
            </div>
            
            <div className="grid-2 mb-4">
                {/* Pôle 1 */}
                <div className="corp-card" style={{ borderTop: '4px solid #00a896' }}>
                   <HeartPulse size={32} style={{ color: '#00a896', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Diagnostic & Ingénierie (Audit)</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Analyse des données RH (absentéisme, turnover), cartographie RPS et audit ergonomique.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>PME (&lt; 50 salariés) :</strong> 3 500 € à 5 000 € HT</li>
                     <li><strong>ETI / Grand Compte :</strong> 8 000 € à 15 000 € HT</li>
                   </ul>
                </div>

                {/* Pôle 2 */}
                <div className="corp-card" style={{ borderTop: '4px solid #00a896' }}>
                   <BrainCircuit size={32} style={{ color: '#00a896', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Prévention & Ergonomie Cognitive</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Aménagement des espaces de travail ("Deep Work"), nutrition fonctionnelle et soutien managérial.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Refonte Ergonomique :</strong> 2 500 € à 4 500 € HT / site</li>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Nutrition & Bien-être :</strong> 15 € à 30 € HT / salarié / mois</li>
                     <li><strong>Ligne d'écoute Psy (24/7) :</strong> 12 € HT / salarié / mois</li>
                   </ul>
                </div>
            </div>

            <div className="grid-2">
                {/* Pôle 3 */}
                <div className="corp-card" style={{ borderTop: '4px solid #00a896' }}>
                   <Users size={32} style={{ color: '#00a896', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Cohésion & Marque Employeur</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Team Building stratégique immersif et accompagnement de la proposition de valeur employé (EVP).</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Séminaires Résilience :</strong> Dès 5 000 € HT</li>
                     <li><strong>Marque Employeur (3 mois) :</strong> 6 000 € à 12 000 € HT</li>
                   </ul>
                </div>

                {/* Pôle 4 */}
                <div className="corp-card" style={{ borderTop: '4px solid #00a896' }}>
                   <BarChart size={32} style={{ color: '#00a896', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Analytics & Mesure SROI</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Corrélation des données QVT avec les indicateurs business. Le Social Return on Investment prouvé chiffré.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Abonnement Pilotage QVT :</strong> 4 000 € à 8 000 € HT / an</li>
                     <li><strong>Inclus :</strong> Dashboard digital, collecte trimestrielle, revue semestrielle avec la DG.</li>
                   </ul>
                </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 0', background: 'var(--color-black)', color: '#fff', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l text-white" style={{marginBottom: '1.5rem'}}>Passez de la dépense à l'investissement humain</h2>
            <Link to="/contact" className="btn" style={{ background: '#00a896' }}>
               Audit de Vitalité <ArrowRight size={18} />
            </Link>
         </div>
      </section>
    </div>
  );
}
