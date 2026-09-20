import { useState, useEffect } from 'react';
import { Globe, Shield, Cpu, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getSiteContent } from '../services/contentStore';
import './PageDefaults.css';

export default function Digital() {
  const [content, setContent] = useState(getSiteContent().digital);

  useEffect(() => {
    const handleUpdate = () => {
      setContent(getSiteContent().digital);
    };
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  return (
    <div className="page-container" style={{ '--current-theme': 'var(--theme-digital)', '--current-theme-dark': 'var(--theme-digital-dark)' }}>
      
      {/* BANNER */}
     <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Infrastructure Technologique & Automatisation</span>
            <h1 className="page-title"><strong style={{color: '#fff'}}>NEXUS Premium</strong> Digital</h1>
            <p className="text-lead text-shadow" style={{ marginBottom: '2rem' }}>
               Le digital n'est pas un centre de coûts ; c'est le levier structurel de la marge.
            </p>
            {getSiteContent().media?.subsidiaryVideos?.digital && (
               <div className="nexus-video-showcase">
                 <div className="nexus-video-frame">
                   <video src={getSiteContent().media.subsidiaryVideos.digital} controls autoPlay loop muted playsInline></video>
                 </div>
               </div>
            )}
         </div>
      </section>

      {/* INTRO */}
      <section className="section bg-white text-center">
         <div className="container">
            <p className="text-lead" style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
               Nous refusons le positionnement réducteur d'agence web ou d'ESN. Notre mission est de transformer une entreprise traditionnelle en un système digital performant, automatisé et évolutif. Nous concevons des infrastructures stratégiques dont la finalité unique est de servir la rentabilité, la scalabilité et l'indépendance opérationnelle du client.
            </p>
         </div>
      </section>

      {/* POLE 1: WEB */}
      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--theme-digital)' }}>Pôle 1</span>
               <h2 className="heading-l">Digitalisation Intelligente & Infrastructures Web</h2>
               <p className="text-lead mx-auto">Architectures Headless, CMS enterprise-grade, sécurité renforcée et autonomie totale.</p>
            </div>
            
            <div className="grid-2">
               <div className="corp-card">
                  <Globe size={32} style={{ color: 'var(--theme-digital)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-3">Sites & Plateformes</h3>
                  <ul style={{ fontSize: '0.95rem', color: '#444' }}>
                     <li style={{ marginBottom: '0.8rem' }}><strong>Site Vitrine Simple (800 € - 1 200 €) :</strong> 5-8 pages, design premium, SEO technique.</li>
                     <li style={{ marginBottom: '0.8rem' }}><strong>Site Corporate (1 500 € - 3 000 €) :</strong> 10-20 pages, espace doc, intégrations CRM.</li>
                     <li style={{ marginBottom: '0.8rem' }}><strong>E-Commerce (2 500 € - 4 500 €) :</strong> Catalogue illimité, paiement sécurisé, gestion de stock.</li>
                     <li><strong>Sur Mesure Complexe (dès 4 000 €) :</strong> Architecture 100% custom, APIs spécifiques.</li>
                  </ul>
                  <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'var(--color-bg)', borderRadius: '8px' }}>
                     <strong>Transfert de propriété du code :</strong> Option exclusive de rachat intégral (+20%).
                  </div>
               </div>

               <div className="corp-card">
                  <Shield size={32} style={{ color: 'var(--theme-digital)', marginBottom: '1rem' }} />
                  <h3 className="heading-m mb-3">Maintenance & Support (OPEX)</h3>
                  <p style={{ fontSize: '0.95rem', color: '#555', marginBottom: '1.5rem' }}>Garantir la pérennité et la sécurité des actifs digitaux.</p>
                  <ul style={{ fontSize: '0.95rem', color: '#444' }}>
                     <li style={{ marginBottom: '1rem' }}>
                       <strong>Maintenance Préventive (dès 100 €/mois) :</strong><br/>
                       Hébergement haute disponibilité, sauvegardes cryptées, monitoring SLA 99.9%, corrections de bugs illimitées.
                     </li>
                     <li>
                       <strong>Maintenance Curative (150 €/heure) :</strong><br/>
                       Forfait minimum de 2h pour interventions ponctuelles sans contrat.
                     </li>
                  </ul>
               </div>
            </div>
         </div>
      </section>

      {/* POLE 2: AUTOMATISATION */}
      <section className="section bg-white">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--theme-digital)' }}>Pôle 2</span>
               <h2 className="heading-l">Automatisation Stratégique & Workflows Intelligents</h2>
            </div>
            
            <div className="grid-2 align-center mb-5">
               <div>
                  <h3 className="heading-m mb-3">L'Architecture "Zéro Compromis"</h3>
                  <p style={{ fontSize: '1rem', color: '#555', marginBottom: '1rem' }}>
                     <strong>NEXUS SaaS Standard (490 € HT) :</strong> Plateforme cloud avec délivrabilité maximale et interopérabilité universelle.
                  </p>
                  <p style={{ fontSize: '1rem', color: '#555', marginBottom: '1.5rem' }}>
                     <strong>Enterprise Dedicated (dès 3 500 € HT) :</strong> Instance 100% dédiée pour les ETI et secteurs réglementés (IP dédiée, API sur-mesure, SLA 4h).
                  </p>
               </div>
               <div className="corp-card" style={{ background: 'var(--color-black)', color: 'var(--color-white)' }}>
                  <h4 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--theme-digital)' }}>Modules Intelligents (SaaS)</h4>
                  <ul style={{ fontSize: '0.9rem', color: '#ccc' }}>
                     <li style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                       <span>Création de Contenu RS (IA générative)</span> <strong>150 € / mois</strong>
                     </li>
                     <li style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', borderBottom: '1px solid #333', paddingBottom: '0.5rem' }}>
                       <span>Prospection Intelligente (Cold-mailing)</span> <strong>250 € / mois</strong>
                     </li>
                     <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                       <span>Acquisition de Leads (Scoring prédictif)</span> <strong>Dès 1 500 € / mois</strong>
                     </li>
                  </ul>
               </div>
            </div>
         </div>
      </section>

      {/* POLE 3: IMMERSION (RC Stars Kiosques) */}
      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--theme-digital)' }}>Pôle 3</span>
               <h2 className="heading-l">{content.pole3.title}</h2>
               <p className="text-lead mx-auto">{content.pole3.subtitle}</p>
            </div>

            <div className="grid-3">
               <div className="marketing-card">
                  <div className="card-body">
                     <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{content.pole3.standard_title}</h3>
                     <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>{content.pole3.standard_desc}</p>
                     <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--theme-digital)' }}>{content.pole3.standard_price}</div>
                     <div style={{ fontSize: '0.85rem', color: '#888' }}>+ 40 € / mois (Support)</div>
                  </div>
               </div>
               <div className="marketing-card">
                  <div className="card-body">
                     <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{content.pole3.premium_title}</h3>
                     <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>{content.pole3.premium_desc}</p>
                     <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--theme-digital)' }}>{content.pole3.premium_price}</div>
                     <div style={{ fontSize: '0.85rem', color: '#888' }}>+ 60 € / mois (Support)</div>
                  </div>
               </div>
               <div className="marketing-card">
                  <div className="card-body">
                     <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>{content.pole3.prestige_title}</h3>
                     <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>{content.pole3.prestige_desc}</p>
                     <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--theme-digital)' }}>{content.pole3.prestige_price}</div>
                     <div style={{ fontSize: '0.85rem', color: '#888' }}>+ 80 € / mois (Support)</div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 0', background: 'var(--color-black)', color: '#fff', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l text-white" style={{marginBottom: '1.5rem'}}>Prêt à digitaliser vos opérations ?</h2>
            <Link to="/contact" className="btn">
               Contacter NEXUS Premium Digital <ArrowRight size={18} />
            </Link>
         </div>
      </section>

    </div>
  );
}
