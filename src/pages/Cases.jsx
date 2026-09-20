import { Link } from 'react-router-dom';
import { ArrowRight, BarChart, Users, Globe, DownloadCloud } from 'lucide-react';
import './Cases.css';

export default function Cases() {
  const cases = [
    {
      client: "Groupe Immobilier National",
      industry: "Real Estate",
      challenge: "Coûts d'acquisition clients trop élevés et processus administratif chronophage. Marges érodées par la masse salariale.",
      solution: "Unification via NEXUS. Déploiement d'un agent IA vocal de qualification de leads (IHA) couplé à une Interface Métier Premium.",
      results: [
        { metric: "-45%", label: "Coût au lead" },
        { metric: "+32%", label: "Taux de conversion" },
        { metric: "140h", label: "Gagnées / semaine" }
      ],
      color: "var(--color-red)"
    },
    {
      client: "Réseau de Franchises Fitness",
      industry: "Sport & Santé",
      challenge: "Manque d'homogénéité dans la formation des coachs et difficultés à vendre du coaching premium 'High-Ticket'.",
      solution: "Création d'une plateforme LMS souveraine pour standardiser l'excellence. Redéfinition du Pricing Power via le pôle Stratégie.",
      results: [
        { metric: "100%", label: "Formation standardisée" },
        { metric: "x2.5", label: "Prix du coaching" },
        { metric: "+85%", label: "CA additionnel / club" }
      ],
      color: "var(--theme-academy)"
    },
    {
      client: "Clinique Esthétique Privée",
      industry: "Santé Premium",
      challenge: "Expérience patient en salle d'attente obsolète. Risques cyber sur les données de santé. Trésorerie dormante.",
      solution: "Installation de 2 Bornes MP44 (Digital) pour le Check-in. Audit Cyber et restructuration patrimoniale pour réinvestir le cash-flow.",
      results: [
        { metric: "0", label: "Attente secrétariat" },
        { metric: "100%", label: "Continuité Cyber assurée" },
        { metric: "1.2M€", label: "Refinancés via Holding" }
      ],
      color: "var(--theme-digital)"
    }
  ];

  return (
    <div className="cases-page">
      
      {/* HEADER */}
      <section className="cases-hero">
        <div className="container">
           <span className="accent-title" style={{ color: 'var(--color-red)' }}>Ils ont franchi le pas</span>
           <h1 className="heading-hero">Preuves par <strong>l'Impact.</strong></h1>
           <p className="text-lead" style={{ maxWidth: '700px', marginTop: '1rem', color: 'var(--color-text-muted)' }}>
             Chez NEXUS Premium Solutions, nous ne vendons pas des heures, nous vendons des résultats systémiques. Découvrez comment l'hybridation transforme les secteurs.
           </p>
        </div>
      </section>

      {/* CASES GRID */}
      <section className="section bg-white">
        <div className="container">
          <div className="cases-grid">
            {cases.map((study, idx) => (
              <div key={idx} className="case-card">
                <div className="case-card-header" style={{ borderTop: `4px solid ${study.color}` }}>
                  <span className="case-industry">{study.industry}</span>
                  <h2 className="case-client">{study.client}</h2>
                </div>
                <div className="case-card-body">
                  <div className="case-section">
                    <h3 className="case-section-title">Le Défi</h3>
                    <p>{study.challenge}</p>
                  </div>
                  <div className="case-section">
                    <h3 className="case-section-title" style={{ color: study.color }}>La Solution Nexus</h3>
                    <p>{study.solution}</p>
                  </div>
                </div>
                <div className="case-card-results" style={{ background: 'var(--color-white-alt)' }}>
                  {study.results.map((res, i) => (
                    <div key={i} className="result-metric">
                      <span className="metric-value" style={{ color: study.color }}>{res.metric}</span>
                      <span className="metric-label">{res.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* METHODOLOGY */}
      <section className="section bg-black text-white text-center">
        <div className="container">
          <h2 className="heading-l text-white mb-5">Pourquoi ces résultats sont-ils anormaux ?</h2>
          <p className="text-lead text-white mx-auto mb-5" style={{ opacity: 0.8 }}>
            90% des cabinets de conseil apportent un rapport PDF. <br/>
            NEXUS livre une infrastructure.
          </p>
          <div className="grid-3">
             <div style={{ padding: '2rem' }}>
                <BarChart size={32} color="var(--color-red)" style={{ margin: '0 auto 1.5rem' }} />
                <h3 className="heading-m text-white mb-2">Audit Millimétrique</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Chaque faille identifiée est quantifiée financièrement avant même de proposer un plan d'action.</p>
             </div>
             <div style={{ padding: '2rem' }}>
                <Users size={32} color="var(--color-red)" style={{ margin: '0 auto 1.5rem' }} />
                <h3 className="heading-m text-white mb-2">Déploiement IHA</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Nous ne codons pas pour coder. Nous automatisons pour dégager du temps humain à haute valeur ajoutée.</p>
             </div>
             <div style={{ padding: '2rem' }}>
                <Globe size={32} color="var(--color-red)" style={{ margin: '0 auto 1.5rem' }} />
                <h3 className="heading-m text-white mb-2">Autonomie Totale</h3>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>À la fin de la mission, vous êtes propriétaire de vos données, de vos plateformes et de vos workflows.</p>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-light text-center">
        <div className="container">
          <h2 className="heading-l" style={{ marginBottom: '1.5rem' }}>Prêt à devenir notre prochain Case Study ?</h2>
          <p className="text-lead mx-auto" style={{ marginBottom: '2rem' }}>
            Soumettez votre entreprise à l'audit NEXUS et découvrez votre potentiel caché.
          </p>
          <Link to="/contact" className="btn">
            Démarrer le processus <ArrowRight size={18} />
          </Link>
        </div>
      </section>
      
    </div>
  );
}
