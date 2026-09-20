import { Link } from 'react-router-dom';
import { Target, Zap, ShieldCheck, ArrowRight, Layers, Workflow, CheckCircle2 } from 'lucide-react';
import './PageDefaults.css';

export default function Synergie() {
  const expertises = [
    { title: "Architecte Stratégique", desc: "Audit passif/actif pour libérer les flux financiers d'investissement." },
    { title: "Ingénierie d'Affaires", desc: "Redéfinition de l'ADN, du pricing et optimisation macro-économique." },
    { title: "Exécution Technologique", desc: "Déploiement de plateformes et solutions digitales sur-mesure." },
    { title: "Encodage du Savoir", desc: "Digitalisation des processus métier via l'Ingénierie du Savoir." }
  ];

  return (
    <div className="page-container">
      
      {/* BANNER */}
      <section className="page-banner">
         <div className="container">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>L'Innovation Systémique</span>
            <h1 className="page-title"><strong style={{color:'#fff'}}>Synergies d'Expertises</strong></h1>
            <p className="text-lead" style={{color:'rgba(255,255,255,0.8)'}}>
               Un écosystème unifié où chaque expertise renforce l'autre pour une performance sans faille.
            </p>
         </div>
      </section>

      {/* CORE CONCEPT */}
      <section className="section bg-white text-center">
         <div className="container">
            <h2 className="heading-l" style={{marginBottom: '1rem'}}>L'Unicité au service du Client</h2>
            <p className="text-lead mx-auto mb-5" style={{ maxWidth: '800px' }}>
               Pour NEXUS Premium Solutions, les silos sont une erreur. Nous opérons une synergie totale entre l'audit financier, le conseil stratégique, le digital et la formation.
            </p>
            
            <div className="grid-2 text-left align-center">
               <div style={{ display: 'grid', gap: '2rem' }}>
                  {expertises.map((exp, i) => (
                    <div key={i} style={{ paddingLeft: '1.5rem', borderLeft: '3px solid var(--color-red)' }}>
                      <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-black)' }}>• {exp.title}</h4>
                      <p className="text-small" style={{ color: '#666' }}>{exp.desc}</p>
                    </div>
                  ))}
               </div>
               <div className="text-center" style={{ background: 'var(--color-bg)', padding: '4rem 2rem', borderRadius: '8px' }}>
                  <Workflow size={80} style={{ color: 'var(--color-red)', marginBottom: '2rem' }} />
                  <p className="text-lead italic" style={{ color: 'var(--color-text-muted)' }}>
                    "Un système n'est performant que si ses composantes communiquent sans friction."
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-light text-center">
         <div className="container">
            <h2 className="heading-l mb-5">Flux Opérationnel NEXUS Premium</h2>
            <div className="grid-3">
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-black)' }}>
                  <h3 className="heading-m mb-2">I. Libération</h3>
                  <p className="text-small" style={{ color: '#666' }}>L'audit patrimonial libère le cash nécessaire à l'investissement stratégique sans toucher à votre capital.</p>
               </div>
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-red)' }}>
                  <h3 className="heading-m mb-2">II. Hybridation</h3>
                  <p className="text-small" style={{ color: '#666' }}>Le conseil définit la vision stratégique qui est alors encodée en outils digitaux haute performance.</p>
               </div>
               <div className="corp-card" style={{ borderTop: '4px solid var(--color-black)' }}>
                  <h3 className="heading-m mb-2">III. Autonomie</h3>
                  <p className="text-small" style={{ color: '#666' }}>L'académie forme vos équipes à piloter ce nouveau système, garantissant une pérennité totale de l'expertise.</p>
               </div>
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="section text-center" style={{ background: 'var(--color-red)', color: 'var(--color-white)' }}>
         <div className="container">
            <h2 className="heading-l text-white mb-4">La Synergie est votre meilleur atout.</h2>
            <Link to="/contact" className="btn" style={{ background: 'var(--color-white)', color: 'var(--color-red)' }}>
               Contacter l'Équipe NEXUS Premium <ArrowRight size={20} />
            </Link>
         </div>
      </section>

    </div>
  );
}
