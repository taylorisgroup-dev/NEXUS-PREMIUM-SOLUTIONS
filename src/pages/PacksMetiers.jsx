import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { getSiteContent } from '../services/contentStore';
import './PacksMetiers.css';
import './PageDefaults.css';

const PACKS = [
  {
    id: 'scale-up',
    number: '01',
    name: 'Scale-Up Intégral',
    colorStart: '#0b132b',
    colorEnd: '#c5a059',
    subsidiaries: ['Digital', 'Capital', 'Consulting'],
    target: 'PME en forte croissance, startups en phase de scale',
    problem: 'Croissance bloquée par un manque de structuration, de financement et d\'infrastructure digitale.',
    bricks: [
      { text: 'Audit stratégique du modèle économique', sub: 'Consulting' },
      { text: 'Digitalisation ERP/CRM sur mesure', sub: 'Digital' },
      { text: 'Automatisation des processus critiques', sub: 'Digital' },
      { text: 'Stratégie de financement et optimisation du capital', sub: 'Capital' },
      { text: 'Accompagnement à la structuration juridique et financière', sub: 'Capital' }
    ],
    benefits: ['Structure scalable', 'Processus automatisés', 'Financement optimisé', 'Vision claire de la croissance']
  },
  {
    id: 'transformation',
    number: '02',
    name: 'Transformation Souveraine',
    colorStart: '#0b132b',
    colorEnd: '#4a0e4e',
    subsidiaries: ['Digital', 'Academy', 'QVT'],
    target: 'Entreprises traditionnelles amorçant leur transition numérique',
    problem: 'Retard digital, perte de savoir-faire au départ des employés clés, résistance au changement.',
    bricks: [
      { text: 'Migration et digitalisation complète des opérations', sub: 'Digital' },
      { text: 'Création de la plateforme e-learning interne LMS', sub: 'Academy' },
      { text: 'Extraction et capitalisation du savoir-faire métier', sub: 'Academy' },
      { text: 'Programme d\'accompagnement au changement', sub: 'QVT' },
      { text: 'Suivi du bien-être et de l\'engagement des équipes', sub: 'QVT' }
    ],
    benefits: ['Indépendance numérique', 'Savoir-faire pérennisé', 'Équipes engagées', 'Transition fluide']
  },
  {
    id: 'performance',
    number: '03',
    name: 'Performance & Résilience',
    colorStart: '#333333',
    colorEnd: '#1b4d3e',
    subsidiaries: ['Consulting', 'QVT', 'Capital'],
    target: 'Entreprises établies cherchant à optimiser leur rentabilité',
    problem: 'Fuites financières invisibles, désengagement des collaborateurs, actifs mal protégés.',
    bricks: [
      { text: 'Audit des fuites financières et optimisation des marges', sub: 'Consulting' },
      { text: 'Restructuration organisationnelle', sub: 'Consulting' },
      { text: 'Programme QVT sur mesure et prévention du burnout', sub: 'QVT' },
      { text: 'Protection de l\'outil de travail et du patrimoine du dirigeant', sub: 'Capital' },
      { text: 'Stratégie patrimoniale personnelle et professionnelle', sub: 'Capital' }
    ],
    benefits: ['Rentabilité accrue', 'Collaborateurs fidélisés', 'Patrimoine protégé', 'Résilience structurelle']
  },
  {
    id: 'retail',
    number: '04',
    name: 'Retail & Phygital',
    colorStart: '#0b132b',
    colorEnd: '#7c0000',
    subsidiaries: ['Digital', 'Smart Apps', 'Hardware'],
    target: 'Commerces, franchises, hôtellerie-restauration',
    problem: 'Expérience physique/digitale déconnectée, opérations manuelles, absence de données clients.',
    bricks: [
      { text: 'Kiosques Interactifs RC Stars', sub: 'Hardware' },
      { text: 'Smart App de commande et réservation', sub: 'Digital' },
      { text: 'Intégration POS / ERP / CRM', sub: 'Digital' },
      { text: 'Interface tactile sur mesure', sub: 'Smart Apps' },
      { text: 'Formation du personnel à l\'écosystème digital', sub: 'Academy' }
    ],
    benefits: ['Expérience client unifiée', 'Opérations automatisées', 'Données clients centralisées', 'ROI mesurable']
  }
];

export default function PacksMetiers() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => {
      setSiteData(getSiteContent());
    };
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  return (
    <div className="page-container packs-page">
      <section className="page-banner" style={{ textAlign: 'center' }}>
        <div className="container">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="accent-title"
          >
            L'Excellence Synergique
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="page-title text-center"
          >
            Packs Métiers NEXUS
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lead mx-auto"
          >
            L'alliance stratégique de nos filiales d'excellence pour résoudre vos défis les plus complexes avec une précision chirurgicale.
          </motion.p>
        </div>
      </section>

      <section className="section bg-light packs-section">
        <div className="container">
          <div className="packs-grid">
            {PACKS.map((pack, index) => (
              <motion.div 
                key={pack.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="pack-card"
              >
                <div 
                  className="pack-header-bar" 
                  style={{ background: `linear-gradient(90deg, ${pack.colorStart}, ${pack.colorEnd})` }}
                />
                
                <div className="pack-body">
                  <div className="pack-title-area">
                    <span className="pack-number" style={{ color: pack.colorEnd }}>{pack.number}</span>
                    <h2 className="pack-name">{pack.name}</h2>
                  </div>

                  <div className="pack-subsidiaries">
                    {pack.subsidiaries.map((sub, i) => (
                      <span key={i} className="sub-badge" style={{ backgroundColor: `${pack.colorEnd}15`, color: pack.colorEnd }}>
                        {sub}
                      </span>
                    ))}
                  </div>

                  <div className="pack-content-grid">
                    <div className="pack-context">
                      <div className="context-block">
                        <h4>Cible</h4>
                        <p>{pack.target}</p>
                      </div>
                      <div className="context-block problem">
                        <h4>Problématique</h4>
                        <p>{pack.problem}</p>
                      </div>
                    </div>

                    <div className="pack-bricks">
                      <h4>Briques Incluses</h4>
                      <ul className="bricks-list">
                        {pack.bricks.map((brick, i) => (
                          <li key={i}>
                            <Check size={18} color={pack.colorEnd} className="brick-icon" />
                            <span>
                              <strong>{brick.text}</strong>
                              <span className="brick-sub">Via NEXUS Premium {brick.sub}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pack-footer">
                    <div className="pack-benefits">
                      {pack.benefits.map((benefit, i) => (
                        <span key={i} className="benefit-tag">
                          {benefit}
                        </span>
                      ))}
                    </div>
                    
                    <div className="pack-actions">
                      <Link to={`/contact?subject=Pack_${pack.id}`} className="btn pack-btn" style={{ backgroundColor: pack.colorEnd }}>
                        Découvrir ce Pack <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white text-center">
        <div className="container">
          <h2 className="heading-l mb-3">Besoin d'une approche sur mesure ?</h2>
          <p className="text-lead mx-auto mb-4" style={{ maxWidth: '700px' }}>
            Vous ne trouvez pas la combinaison parfaite pour votre entreprise ? Utilisez notre moteur de diagnostic pour identifier les leviers exacts dont vous avez besoin.
          </p>
          <Link to="/diagnostic" className="btn-outline">
            Lancer le Diagnostic IHA <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
}
