import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Rocket, Users2 } from 'lucide-react';
import { getSiteContent } from '../services/contentStore';
import './About.css';

export default function About() {
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => {
      setSiteData(getSiteContent());
    };
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const content = siteData?.about || {};
  const media = siteData?.media || {};
  const hero = content?.hero || {};
  const manifesto = content?.manifesto || {};

  const heroImg = media?.sectionImages?.aboutHero || "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80";
  const strategyImg = media?.sectionImages?.aboutStrategy || "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=600&q=80";

  return (
    <div className="about-page">
      
      {/* 1. HERO VISION */}
      <section className="about-hero">
        <div className="container">
          <div className="grid-2 align-center">
            <div>
              <div className="accent-title">{hero.tagline || "Notre Vision"}</div>
              <h1 className="heading-hero">
                {hero.title_bold || "Plus qu'un nom,"} <br/> <span style={{ color: 'var(--color-red)' }}>{hero.title_red || "une Connexion."}</span>
              </h1>
              <p className="text-lead">
                {hero.subtitle || "Nexus signifie \"le lien\" en latin. C'est l'essence de NEXUS Premium Solutions : bâtir la connexion parfaite entre votre vision stratégique et son exécution technologique."}
              </p>
            </div>
            <div className="about-visual text-center">
              <img src={heroImg} alt="Nexus Premium Vision" style={{ borderRadius: '10px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }} />
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO SECTION */}
      {media.presentationVideo && (
        <section className="section bg-white" style={{ padding: '3.5rem 0', borderTop: '1px solid var(--color-border)' }}>
          <div className="container text-center">
            <span className="accent-title">Immersif</span>
            <h2 className="heading-l mb-3" style={{ fontSize: '2.2rem', fontWeight: 900 }}>Vision &amp; Expertise en Action</h2>
            <p style={{ maxWidth: '600px', margin: '0 auto 1.5rem', color: '#666', fontSize: '1rem' }}>
              Plongez au cœur de nos réalisations technologiques et de nos méthodologies de pointe.
            </p>
            <div className="nexus-video-showcase">
              <div className="nexus-video-frame">
                <video src={media.presentationVideo} controls autoPlay loop muted playsInline></video>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 2. MANIFESTO */}
      <section className="section bg-black text-white text-center">
        <div className="container" style={{ maxWidth: '800px' }}>
          <p className="text-lead mx-auto" style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.8)', fontSize: '1.4rem', lineHeight: '1.8' }}>
            "{manifesto.quote || "La performance n'est pas le fruit du hasard, mais la conséquence directe d'une architecture de liens cohérente entre stratégie, digital et intelligence hybride."}"
          </p>
          <span className="mt-5" style={{ display: 'block', color: 'var(--color-red)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '2px' }}>
            {manifesto.author || "Nahim ROUBACHE — Fondateur NEXUS"}
          </span>
        </div>
      </section>

      {/* 3. CORE PILLARS */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <span className="accent-title">Les Piliers NEXUS Premium</span>
            <h2 className="heading-l">Une Structure Infaillible</h2>
          </div>
          <div className="grid-3">
            <div className="corp-card text-center" style={{ borderTop: '4px solid var(--color-red)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-red)', marginBottom: '1rem', letterSpacing: '1px' }}>01</div>
              <h3 className="heading-m mb-2">Qualité Premium</h3>
              <p className="text-small">Un engagement absolu sur l'excellence. Nous ne livrons pas des projets, nous bâtissons des standards d'industrie.</p>
            </div>
            <div className="corp-card text-center" style={{ borderTop: '4px solid var(--color-black)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-black)', marginBottom: '1rem', letterSpacing: '1px' }}>02</div>
              <h3 className="heading-m mb-2">Synergie de Solutions</h3>
              <p className="text-small">Une approche unifiée. De l'ingénierie d'affaires à l'IA, nous couvrons tous les leviers de votre performance.</p>
            </div>
            <div className="corp-card text-center" style={{ borderTop: '4px solid var(--color-red)' }}>
              <div style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-red)', marginBottom: '1rem', letterSpacing: '1px' }}>03</div>
              <h3 className="heading-m mb-2">Souveraineté Totale</h3>
              <p className="text-small">Sanctuarisation de vos actifs et de votre savoir-faire. Vous restez l'unique maître de votre destin numérique.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STRATEGIC APPROACH */}
      <section className="section bg-white">
        <div className="container">
          <div className="grid-2 align-center">
            <div className="about-visual text-center">
               <img src={strategyImg} alt="Nexus Connection" style={{ borderRadius: '10px', boxShadow: '0 20px 50px rgba(0,0,0,0.1)' }} />
            </div>
            <div>
              <span className="accent-title">Approche Stratégique</span>
              <h2 className="heading-l mb-4">Une Synergie <br/> Indestructible.</h2>
              <div style={{ marginTop: '2rem' }}>
                <div style={{ marginBottom: '2rem', paddingLeft: '1.5rem', borderLeft: '3px solid var(--color-red)' }}>
                  <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-black)' }}>Diagnostic ADN</h4>
                  <p className="text-small">Nous identifions les noeuds stratégiques et les points de friction pour libérer vos flux de croissance invisibles.</p>
                </div>
                <div style={{ paddingLeft: '1.5rem', borderLeft: '3px solid var(--color-black)' }}>
                  <h4 style={{ textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem', color: 'var(--color-black)' }}>Hybridation IHA</h4>
                  <p className="text-small">Nous connectons le discernement humain à la puissance algorithmique pour une exécution chirurgicale et sans faille.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="section text-center" style={{ background: 'var(--color-red)', color: 'var(--color-white)' }}>
         <div className="container">
            <h2 className="heading-l mb-4" style={{ color: 'var(--color-white)' }}>Prêt à Connecter votre Potentiel ?</h2>
            <Link to="/contact" className="btn" style={{ background: 'var(--color-white)', color: 'var(--color-red)' }}>
               Lancer l'Audit Stratégique <ArrowRight size={20} />
            </Link>
         </div>
      </section>

    </div>
  );
}
