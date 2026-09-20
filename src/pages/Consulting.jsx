import { Target, Key, Repeat, Layers, Shield, ArrowRight, Building2, Workflow, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import './PageDefaults.css';

import { useState, useEffect } from 'react';
import { getSiteContent } from '../services/contentStore';

export default function Consulting() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => setSiteData(getSiteContent());
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const media = siteData?.media || {};
  const videoSrc = media.subsidiaryVideos?.consulting || "";

  return (
    <div className="page-container" style={{ '--current-theme': 'var(--theme-consulting)', '--current-theme-dark': '#111' }}>
      
      {/* BANNER */}
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Architecture Stratégique & Opérationnelle</span>
            <h1 className="page-title"><strong style={{color: '#fff'}}>NEXUS Premium</strong> Consulting</h1>
            <p className="text-lead text-shadow" style={{ marginBottom: '2rem' }}>
               L'architecte de votre performance organisationnelle.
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

      {/* INTRO */}
      <section className="section bg-white text-center">
         <div className="container">
            <p className="text-lead" style={{ maxWidth: '900px', margin: '0 auto', fontSize: '1.2rem', lineHeight: '1.8' }}>
               Notre philosophie repose sur un postulat simple : une entreprise est un organisme vivant dont la santé dépend de l'alignement parfait entre sa stratégie, son organisation et ses processus. Chez <strong>NEXUS Premium Consulting</strong>, chaque recommandation est soumise au test de l'exécutabilité et de la rentabilité.
            </p>
         </div>
      </section>

      {/* AUDIT 3 DIMENSIONS */}
      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title" style={{ color: 'var(--theme-consulting)' }}>Doctrine Stratégique</span>
               <h2 className="heading-l">Audit Stratégique Global en 3 Dimensions</h2>
               <p className="text-lead mx-auto" style={{maxWidth: '800px'}}>Nous disséquons l'entreprise dans sa totalité, en appliquant la rigueur scientifique de l'IHA pour transformer chaque constat en levier activable.</p>
            </div>
            
            <div className="grid-3">
               <div className="corp-card">
                  <Building2 size={32} style={{ color: 'var(--theme-consulting)', marginBottom: '1rem' }} />
                  <h3 style={{fontSize: '1.2rem', marginBottom: '0.8rem'}}>Modèle Économique</h3>
                  <p style={{fontSize: '0.9rem', color: '#666', marginBottom: '1rem'}}>Comprendre la généalogie des revenus et identifier les pertes invisibles.</p>
                  <ul style={{fontSize: '0.9rem', color: '#666'}}>
                    <li>• Analyse des marges réelles</li>
                    <li>• Étude des charges structurelles</li>
                    <li>• Solidité face aux chocs exogènes</li>
                  </ul>
               </div>
               <div className="corp-card">
                  <Workflow size={32} style={{ color: 'var(--theme-consulting)', marginBottom: '1rem' }} />
                  <h3 style={{fontSize: '1.2rem', marginBottom: '0.8rem'}}>Organisation Interne</h3>
                  <p style={{fontSize: '0.9rem', color: '#666', marginBottom: '1rem'}}>Supprimer la dépendance excessive à l'humain pour les tâches répétitives.</p>
                  <ul style={{fontSize: '0.9rem', color: '#666'}}>
                    <li>• Cartographie des flux opérationnels</li>
                    <li>• Détection des doublons</li>
                    <li>• Évaluation de l'automatisation</li>
                  </ul>
               </div>
               <div className="corp-card">
                  <LineChart size={32} style={{ color: 'var(--theme-consulting)', marginBottom: '1rem' }} />
                  <h3 style={{fontSize: '1.2rem', marginBottom: '0.8rem'}}>Performance Commerciale</h3>
                  <p style={{fontSize: '0.9rem', color: '#666', marginBottom: '1rem'}}>Optimiser la génération de revenus et le taux de conversion.</p>
                  <ul style={{fontSize: '0.9rem', color: '#666'}}>
                    <li>• Analyse concurrentielle</li>
                    <li>• Positionnement prix</li>
                    <li>• Performance des canaux d'acquisition</li>
                  </ul>
               </div>
            </div>
         </div>
      </section>

      {/* CATALOGUE TECHNIQUE */}
      <section className="section bg-white">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title">Catalogue des Prestations</span>
               <h2 className="heading-l">Pack Audit Global (3 Étapes)</h2>
               <p className="text-lead mx-auto">De 900 € à 1 500 € HT selon la complexité structurelle de l'entité.</p>
            </div>

            <div className="grid-3 mb-5">
               <div className="marketing-card">
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '1.2rem' }}>Étape 1 : Audit Global</h3>
                      <span style={{ fontWeight: 'bold', color: 'var(--theme-consulting)' }}>350 € HT</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Collecte, normalisation et cartographie initiale des données.</p>
                    <ul style={{ fontSize: '0.85rem', color: '#666' }}>
                      <li>• Extraction des données financières</li>
                      <li>• Value Stream Mapping (BPMN 2.0)</li>
                      <li>• Audit de maturité digitale</li>
                      <li>• Entretiens structurés (45-60 min)</li>
                    </ul>
                  </div>
               </div>
               <div className="marketing-card">
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '1.2rem' }}>Étape 2 : Détection des Failles</h3>
                      <span style={{ fontWeight: 'bold', color: 'var(--theme-consulting)' }}>300 € HT</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Analyse microscopique et quantification des pertes (Ingénierie des frictions).</p>
                    <ul style={{ fontSize: '0.85rem', color: '#666' }}>
                      <li>• Gap Analysis (As-Is / To-Be)</li>
                      <li>• Identification des goulots d'étranglement</li>
                      <li>• Audit de la matrice RACI</li>
                      <li>• Calcul des fuites financières invisibles</li>
                    </ul>
                  </div>
               </div>
               <div className="marketing-card">
                  <div className="card-body">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <h3 style={{ fontSize: '1.2rem' }}>Étape 3 : Plan d'Action</h3>
                      <span style={{ fontWeight: 'bold', color: 'var(--theme-consulting)' }}>250 € HT</span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#555', marginBottom: '1rem' }}>Préconisations stratégiques et feuilles de route exécutables.</p>
                    <ul style={{ fontSize: '0.85rem', color: '#666' }}>
                      <li>• Matrice de priorisation Impact/Effort</li>
                      <li>• Modélisation financière prévisionnelle</li>
                      <li>• Définition des KPIs de pilotage</li>
                      <li>• Plan d'action exécutable (90-180 jours)</li>
                    </ul>
                  </div>
               </div>
            </div>

            <div className="corp-card" style={{ background: 'var(--color-bg)' }}>
               <h3 className="heading-m mb-3">La Business Factory</h3>
               <p style={{ fontSize: '1rem', color: '#555', marginBottom: '1.5rem' }}>
                 Création et industrialisation de modèles d'affaires. Une prestation d'excellence (Business Clé en Main) pour déployer des concepts sur des marchés fragmentés. Budget minimum de 20 000 € HT d'investissement opérationnel.
               </p>
               <h4 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Levier de Conversion :</h4>
               <p style={{ fontSize: '0.9rem', color: '#666' }}>
                 "Si le client souscrit au Pack Transformation Systémique ou au Pack Business Clé en Main dans les 30 jours, le montant de l'audit (1 500 € max) sera intégralement déduit de la prestation suivante."
               </p>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '6rem 0', background: 'var(--color-black)', color: '#fff', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l text-white" style={{marginBottom: '1.5rem'}}>Prêt pour un diagnostic sans compromis ?</h2>
            <Link to="/contact" className="btn">
               Contacter NEXUS Premium Consulting <ArrowRight size={18} />
            </Link>
         </div>
      </section>

    </div>
  );
}
