import { GraduationCap, Brain, ShieldCheck, Cpu, Database, Blocks, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PageDefaults.css';

import { useState, useEffect } from 'react';
import { getSiteContent } from '../services/contentStore';

export default function Academy() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => setSiteData(getSiteContent());
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const videoSrc = siteData?.media?.subsidiaryVideos?.academy || "";

  return (
    <div className="page-container" style={{ '--current-theme': 'var(--theme-academy)', '--current-theme-dark': 'var(--theme-academy-dark)' }}>
      
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Capital Intellectuel & Compétence</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>NEXUS Premium</strong> Academy</h1>
            <p className="text-lead text-shadow" style={{color:'rgba(255,255,255,0.8)', marginBottom: '2rem'}}>
              La capitalisation du savoir via l'Intelligence Artificielle et la Tokenomics Pédagogique.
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

      <section className="section bg-white">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--current-theme)' }}>Notre Doctrine</span>
               <h2 className="heading-l">Transformer la formation en actif scalable.</h2>
               <p className="text-lead mx-auto" style={{maxWidth: '900px'}}>
                 Une entreprise qui ne forme pas dépend du marché du travail et subit sa pénurie de talents. NEXUS Premium Academy intègre des moteurs d'IA générative pour transformer votre documentation interne en parcours de formation complets, structurés et exportables à la vitesse de l'information moderne.
               </p>
            </div>
         </div>
      </section>

      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--current-theme)' }}>Solutions & Tarification</span>
               <h2 className="heading-l">Catalogue des Prestations (Version 3.0)</h2>
            </div>
            
            <div className="grid-3 mb-5">
                {/* Enterprise */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-academy)' }}>
                   <Database size={32} style={{ color: 'var(--theme-academy)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">Enterprise (B2B Marge)</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Pour Centres de Formation certifiés et ETI. Instance IA souveraine complète.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Déploiement (CAPEX):</strong> 55 000€ à 95 000€</li>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Support (OPEX):</strong> 1 500€ / mois</li>
                     <li><strong>Tokens IA:</strong> 2 500€ les 100 Crédits Pédagogiques.</li>
                   </ul>
                </div>
                
                {/* On-Demand */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-academy)' }}>
                   <Cpu size={32} style={{ color: 'var(--theme-academy)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">On-Demand (SaaS)</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Pour Indépendants, Coachs, et PME. Générateur E-Learning à la carte.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Génération à l'acte:</strong> Dès 150€ / module</li>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Pack SaaS Starter:</strong> 290€ / mois (5 crédits)</li>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Pack SaaS Pro:</strong> 790€ / mois (20 crédits)</li>
                     <li><strong>Pack SaaS Business:</strong> 1 490€ / mois (50 crédits)</li>
                   </ul>
                </div>
                
                {/* LMS Custom */}
                <div className="corp-card" style={{ borderTop: '4px solid var(--theme-academy)' }}>
                   <Blocks size={32} style={{ color: 'var(--theme-academy)', marginBottom: '1rem' }} />
                   <h3 className="heading-m mb-3">LMS Sur-Mesure</h3>
                   <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Infrastructure EdTech Premium avec module E-Commerce intégré.</p>
                   <ul style={{ fontSize: '0.85rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Développement:</strong> 75 000€ à 150 000€</li>
                     <li style={{ marginBottom: '0.5rem' }}><strong>Maintenance / Hébergement:</strong> 1 500€ à 2 500€ / mois</li>
                   </ul>
                </div>
            </div>

            <div className="corp-card" style={{ background: 'var(--color-black)', color: 'var(--color-white)', textAlign: 'center' }}>
               <h3 className="heading-m mb-3" style={{ color: 'var(--theme-academy)' }}>La Synergie Ultime : Bundle Souveraineté Totale</h3>
               <p style={{ fontSize: '1rem', color: '#ccc', maxWidth: '800px', margin: '0 auto' }}>
                 Moteur de Génération IA + Plateforme LMS E-Commerce intégrée. <br/><br/>
                 <strong>CAPEX : 120 000 € HT</strong> (au lieu de 130 000 € minimum)<br/>
                 <strong>OPEX : 3 000 € / mois</strong> (incluant la maintenance LMS, l'hébergement et 100 Crédits IA)
               </p>
            </div>
         </div>
      </section>

      <section style={{ padding: '6rem 0', background: 'var(--color-white)', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l" style={{marginBottom: '1.5rem'}}>Digitalisez votre savoir dès aujourd'hui</h2>
            <Link to="/contact" className="btn" style={{ background: 'var(--theme-academy)' }}>
               Consulter NEXUS Premium Academy <ArrowRight size={18} />
            </Link>
         </div>
      </section>
    </div>
  );
}
