import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Cpu, Users2, ShieldCheck, LineChart, Network, Layers } from 'lucide-react';
import './Adn.css';

export default function Adn() {
  return (
    <div className="adn-page">
      
      {/* HERO BANNER */}
      <section className="adn-hero" style={{ background: 'linear-gradient(135deg, #0f0f0f, #1a1a2e)' }}>
         <div className="container">
            <span className="accent-title" style={{ color: 'var(--theme-hub)' }}>L'Équation de la Performance</span>
            <h1 className="heading-hero" style={{ marginBottom: '1.5rem', color: '#fff' }}>L'ADN NEXUS.</h1>
            <p className="text-lead" style={{ color: 'rgba(255,255,255,0.9)', maxWidth: '850px' }}>
              <strong>NEXUS Premium Solutions</strong> repose sur la conviction que la performance durable ne résulte jamais d'une action isolée, mais d'une architecture globale et systémique.
            </p>
         </div>
      </section>

      {/* UNE APPROCHE SYSTEMIQUE DES 9 DIMENSIONS */}
      <section className="section bg-white text-center">
         <div className="container">
            <span className="accent-title">Méthodologie Systémique</span>
            <h2 className="heading-l" style={{ marginBottom: '1.5rem' }}>La plupart des prestataires répondent à une demande.<br />Nous analysons les causes profondes.</h2>
            <p className="text-lead mx-auto mb-5" style={{ maxWidth: '850px', color: '#555' }}>
               Avant de proposer une solution, nous analysons l'organisation dans son ensemble à travers <strong>9 piliers fondamentaux</strong> :
            </p>

            <div className="grid-3 text-left">
               <div className="corp-card" style={{ borderLeft: '4px solid var(--color-red)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>1. La Stratégie</h4>
                  <p className="text-small" style={{ color: '#666' }}>Alignement de la vision globale et des objectifs de croissance à long terme.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid var(--color-red)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>2. Le Modèle Économique</h4>
                  <p className="text-small" style={{ color: '#666' }}>Analyse de la rentabilité, du pricing power et de la proposition de valeur.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid var(--color-red)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>3. Les Processus Internes</h4>
                  <p className="text-small" style={{ color: '#666' }}>Cartographie des flux d'exécution et élimination des frictions opérationnelles.</p>
               </div>

               <div className="corp-card" style={{ borderLeft: '4px solid var(--theme-digital)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>4. Les Outils Numériques</h4>
                  <p className="text-small" style={{ color: '#666' }}>Modernisation des infrastructures tech, logiciels métiers et solutions SaaS.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid var(--theme-digital)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>5. L'Organisation Humaine</h4>
                  <p className="text-small" style={{ color: '#666' }}>Qualité de vie au travail (QVT), ergonomie cognitive et gestion des équipes.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid var(--theme-digital)' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>6. Les Compétences</h4>
                  <p className="text-small" style={{ color: '#666' }}>Montée en compétences, ingénierie pédagogique et académies d'entreprise.</p>
               </div>

               <div className="corp-card" style={{ borderLeft: '4px solid #2c5f2d' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>7. La Communication</h4>
                  <p className="text-small" style={{ color: '#666' }}>Marque employeur, visibilité stratégique et positionnement d'autorité.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid #2c5f2d' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>8. Les Ressources Financières</h4>
                  <p className="text-small" style={{ color: '#666' }}>Restructuration de dette, solutions de financement et optimisation de trésorerie.</p>
               </div>
               <div className="corp-card" style={{ borderLeft: '4px solid #2c5f2d' }}>
                  <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--color-black)' }}>9. Les Perspectives</h4>
                  <p className="text-small" style={{ color: '#666' }}>Anticipation des mutations de marché et accompagnement au changement.</p>
               </div>
            </div>
         </div>
      </section>

      {/* INTELLIGENCE HYBRIDE */}
      <section className="section bg-black text-white">
         <div className="container">
            <div className="grid-2 align-center">
               <div>
                  <span className="accent-title" style={{ color: 'var(--color-red)' }}>Notre Facteur Différenciant</span>
                  <h2 className="heading-l text-white mb-4">L'Hybridation IHA</h2>
                  <p className="text-lead text-white" style={{ opacity: 0.9, marginBottom: '1.5rem' }}>
                    La technologie seule n'est qu'un outil. L'humain seul est limité par sa vitesse d'exécution. Le futur appartient à la fusion des deux.
                  </p>
                  <p style={{ marginBottom: '2rem', color: '#ccc', lineHeight: '1.8' }}>
                    <strong>NEXUS Premium Solutions</strong> ne se contente pas d'implémenter des outils ; nous créons une synergie organique entre le discernement stratégique humain (IH) et la puissance de traitement algorithmique (IA).
                  </p>
                  <div className="iha-formula">
                     <span className="formula-part">IH</span>
                     <span className="formula-plus">+</span>
                     <span className="formula-part">IA</span>
                     <span className="formula-equal">=</span>
                     <span className="formula-result">IHA</span>
                  </div>
               </div>
               <div className="text-center">
                  <img 
                    src="/logos/nexus-premium.jpg" 
                    alt="NEXUS DNA Concept" 
                    style={{ maxWidth: '380px', borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', background: '#fff', padding: '1.5rem' }} 
                  />
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--color-red)', color: '#fff', textAlign: 'center' }}>
         <div className="container">
            <h2 className="heading-l text-white" style={{ marginBottom: '1.5rem' }}>Rejoignez l'Élite de la Performance.</h2>
            <p className="text-lead text-white" style={{ opacity: 0.9, marginBottom: '2rem' }}>
              Transformer aujourd'hui. Accélérer demain. Pérenniser durablement. <br/> 
              <strong>NEXUS : Votre partenaire stratégique d'excellence.</strong>
            </p>
            <div className="flex-center gap-2">
               <Link to="/contact" className="btn" style={{ background: '#fff', color: 'var(--color-red)' }}>
                  Démarrer l'audit <ArrowRight size={20} />
               </Link>
               <Link to="/about" className="btn-outline" style={{ borderColor: '#fff', color: '#fff' }}>
                  Découvrir la vision institutionnelle
               </Link>
            </div>
         </div>
      </section>

    </div>
  );
}
