import { useParams, Link } from 'react-router-dom';
import { Chrome, BarChart3, Cpu, ArrowRight, Zap, Target, ShieldCheck, Box, MessageSquare } from 'lucide-react';
import './Solutions.css';

const CONTENT = {
  digital: {
    title: "Digital & Tech",
    tagline: "La connexion haute performance entre vos données et vos actifs.",
    problem: "L'absence de lien fluide entre vos outils digitaux crée une déperdition massive de valeur.",
    solution: "NEXUS Premium crée la synergie : des écosystèmes digitaux connectés, où chaque application renforce l'autre pour un ROI décuplé.",
    features: [
      "Plateformes Web Performance & SEO",
      "Écosystèmes E-commerce Scalables",
      "Souveraineté & Sécurité des Données",
      "Interfaces Métiers Simples & Premium"
    ]
  },
  consulting: {
    title: "Conseil Stratégique",
    tagline: "Le lien vital entre votre vision et sa rentabilité réelle.",
    problem: "Une vision sans exécution structurée reste une simple dépense.",
    solution: "Ingénierie d'affaires et pricing power. Nous créons la connexion optimale entre vos ressources et vos objectifs de croissance.",
    features: [
      "Audit Stratégique & Diagnostic ROI",
      "Restructuration des Processus Métiers",
      "Ingénierie d'Affaires & Pricing Power",
      "Accompagnement Dirigeants Élite"
    ]
  },
  ai: {
    title: "Intelligence Artificielle (IHA)",
    tagline: "Connecter l'intelligence humaine à la puissance algorithmique.",
    problem: "Le hiatus entre vos talents et les nouvelles technologies freine votre agilité.",
    solution: "Intelligence Hybride Arborythmique. Nous intégrons l'IA comme un lien organique pour automatiser l'excellence et libérer vos équipes.",
    features: [
      "Automatisation des Workflows par l'IA",
      "Déploiement d'Agents IA Personnalisés",
      "Analyse de Données & Prédiction Stratégique",
      "Formation & Acculturation Élite"
    ]
  }
};

export default function Solutions() {
  const { category } = useParams();
  const activeKey = (category && CONTENT[category]) ? category : 'digital';
  const data = CONTENT[activeKey];

  return (
    <div className="solutions-page">
      
      {/* HEADER SECTION */}
      <section className="solutions-header section">
        <div className="container">
          <div className="header-nav animate-fade-in">
            {Object.keys(CONTENT).map(key => (
              <Link 
                key={key} 
                to={`/solutions/${key}`} 
                className={`nav-tab ${activeKey === key ? 'active' : ''}`}
              >
                {CONTENT[key].title}
              </Link>
            ))}
          </div>
          
          <div className="header-content text-center">
            <h1 className="heading-hero text-gradient animate-slide-up">{data.title}</h1>
            <p className="text-lead animate-slide-up-delay">{data.tagline}</p>
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION SECTION */}
      <section className="section-alt">
        <div className="container">
          <div className="grid-2">
            <div className="problem-block glass-card">
              <span className="badge-tag">Points de Friction</span>
              <h3>{data.problem}</h3>
            </div>
            <div className="solution-block glass-card highlighted">
              <span className="badge-tag">Le Nexus Premium</span>
              <h3>{data.solution}</h3>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="heading-l">Nos Axes d'Intervention</h2>
          </div>
          <div className="grid-2">
            {data.features.map((feature, index) => (
              <div key={index} className="feature-item animate-fade-in">
                <Box size={24} className="icon-accent" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="section solutions-cta">
        <div className="container text-center">
          <div className="glass-card cta-box">
            <h2 className="heading-l mb-4">Besoin d'une expertise en <br/> <span className="text-accent">{data.title} ?</span></h2>
            <Link to="/contact" className="btn-premium">
              Discuter de votre projet <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
