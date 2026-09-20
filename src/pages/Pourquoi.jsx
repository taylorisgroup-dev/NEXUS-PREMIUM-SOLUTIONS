import { Link } from 'react-router-dom';
import { Target, Zap, ShieldCheck, ArrowRight, Cpu, Layers, Link as LinkIcon } from 'lucide-react';
import './PageDefaults.css';

export default function Pourquoi() {
  return (
    <div className="page-container">
      
      {/* BANNER */}
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Notre Raison d'Être</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>Pourquoi NEXUS ?</strong></h1>
            <p className="text-lead" style={{color:'rgba(255,255,255,0.8)'}}>
               Parce que la performance n'est pas une question d'outils, mais une question de connexions.
            </p>
         </div>
      </section>

      {/* ORIGIN STORY */}
      <section className="section bg-white">
         <div className="container">
            <div className="grid-2 align-center">
               <div>
                  <h2 className="heading-l mb-4">L'Étymologie de la Réussite</h2>
                  <p className="text-lead mb-4" style={{ color: 'var(--color-black)', fontWeight: 'bold' }}>
                    <strong>NEXUS</strong> signifie "le lien" en latin. 
                  </p>
                  <p className="mb-4 text-lead">
                    Dans une ère de saturation technologique, le véritable avantage concurrentiel ne réside plus dans l'acquisition de logiciels, mais dans la <strong>systémique</strong> de vos actifs.
                  </p>
                  <p className="mb-4 text-lead">
                    NEXUS Premium Solutions a été fondée sur une conviction radicale : votre rentabilité est bridée par les silos entre votre vision stratégique (IH) et votre exécution opérationnelle (IA).
                  </p>
                  <p className="text-lead">
                    Nous sommes le <strong>Nœud Central</strong> qui connecte ces pôles pour créer un écosystème de croissance inarrêtable.
                  </p>
               </div>
               <div className="text-center">
                  <div style={{ background: 'var(--color-bg)', display: 'inline-block', padding: '4rem', borderRadius: '50%' }}>
                    <LinkIcon size={120} style={{ color: 'var(--color-red)' }} />
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* COMPARISON */}
      <section className="section bg-light">
         <div className="container">
            <div className="text-center mb-5">
               <span className="accent-title">La Différence</span>
               <h2 className="heading-l">Prestataire Classique vs NEXUS</h2>
               <p className="text-lead mx-auto">La différence entre un simple outil et une architecture de performance.</p>
            </div>
            
            <div className="corp-card" style={{ padding: '0', overflow: 'hidden' }}>
               <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ background: 'var(--color-black)', color: 'var(--color-white)' }}>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold' }}>Critère</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold', borderLeft: '1px solid #333' }}>Approche Classique</th>
                      <th style={{ padding: '1.5rem', fontWeight: 'bold', color: 'var(--color-red)', borderLeft: '1px solid #333' }}>Approche NEXUS</th>
                    </tr>
                  </thead>
                  <tbody style={{ color: 'var(--color-text)' }}>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '1.5rem', fontWeight: 700 }}>Vision</td>
                      <td style={{ padding: '1.5rem', borderLeft: '1px solid var(--color-border)' }}>Silos (un outil pour un besoin)</td>
                      <td style={{ padding: '1.5rem', fontWeight: 'bold', borderLeft: '1px solid var(--color-border)' }}>Systémique (une synergie globale)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '1.5rem', fontWeight: 700 }}>Cœur de métier</td>
                      <td style={{ padding: '1.5rem', borderLeft: '1px solid var(--color-border)' }}>Exécution technique pure</td>
                      <td style={{ padding: '1.5rem', fontWeight: 'bold', borderLeft: '1px solid var(--color-border)' }}>Ingénierie Hybride (IHA)</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                      <td style={{ padding: '1.5rem', fontWeight: 700 }}>Objectif</td>
                      <td style={{ padding: '1.5rem', borderLeft: '1px solid var(--color-border)' }}>Fonctionnalité technique</td>
                      <td style={{ padding: '1.5rem', fontWeight: 'bold', borderLeft: '1px solid var(--color-border)' }}>ROI & Pricing Power</td>
                    </tr>
                    <tr>
                      <td style={{ padding: '1.5rem', fontWeight: 700 }}>Accompagnement</td>
                      <td style={{ padding: '1.5rem', borderLeft: '1px solid var(--color-border)' }}>One-shot / Support technique</td>
                      <td style={{ padding: '1.5rem', fontWeight: 'bold', borderLeft: '1px solid var(--color-border)' }}>Partenariat Stratégique Premium</td>
                    </tr>
                  </tbody>
               </table>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="section text-center" style={{ background: 'var(--color-black)', color: 'var(--color-white)' }}>
         <div className="container">
            <h2 className="heading-l text-white mb-4">Pourquoi attendre pour performer ?</h2>
            <Link to="/contact" className="btn">
               Contacter un Architecte NEXUS Premium <ArrowRight size={20} />
            </Link>
         </div>
      </section>

    </div>
  );
}
