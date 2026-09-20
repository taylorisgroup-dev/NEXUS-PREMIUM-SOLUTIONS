import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, AlertTriangle, Search, Zap, Users, TrendingUp, Wifi, BarChart3 } from 'lucide-react';
import { getSiteContent } from '../services/contentStore';
import './Home.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
};

const painPoints = [
  { icon: AlertTriangle, key: 'pain_manual' },
  { icon: Wifi,          key: 'pain_tools' },
  { icon: Search,        key: 'pain_data' },
  { icon: Zap,           key: 'pain_process' },
  { icon: BarChart3,     key: 'pain_digital' },
  { icon: TrendingUp,    key: 'pain_growth' },
];

const auditDimensions = [
  'Organisation', 'Processus', 'Digital', 'IA', 'Commercial',
  'RH / QVT', 'Finance', 'Formation', 'Hardware', 'Données',
  'Communication', 'Expérience Client'
];

export default function Home() {
  const { t } = useTranslation();
  const [siteData, setSiteData] = useState(getSiteContent());

  useEffect(() => {
    const handleUpdate = () => setSiteData(getSiteContent());
    window.addEventListener('nexus_content_update', handleUpdate);
    return () => window.removeEventListener('nexus_content_update', handleUpdate);
  }, []);

  const content = siteData?.home || {};
  const media = siteData?.media || {};
  const hero = content?.hero || {};
  const approach = content?.approach || {};
  const cta = content?.cta || {};
  const subsidiaries = Array.isArray(content?.subsidiaries) && content.subsidiaries.length > 0 
    ? content.subsidiaries 
    : [];
  const expertises = content?.expertises || {};

  const heroVideo = media.heroVideo || "https://assets.mixkit.co/videos/preview/mixkit-business-people-walking-in-a-lobby-of-a-large-office-4112-large.mp4";
  const approachImg = media.sectionImages?.homeApproach || approach.image_url || "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80";

  return (
    <div className="home-page">
      
      {/* ═══════ HERO V3 ═══════ */}
      <section className="home-hero">
        <div className="home-hero-bg">
          <video key={heroVideo} autoPlay loop muted playsInline className="hero-video">
            <source src={heroVideo} type="video/mp4" />
          </video>
          <div className="hero-overlay" style={{ opacity: media.heroOverlayOpacity ?? 0.65 }}></div>
        </div>

        <div className="container hero-content-wrapper text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.p variants={fadeInUp} className="hero-brand-motto">
              {t('hero.brand_motto', "Votre entreprise d'abord.")}
              <br />
              <span style={{ color: 'var(--color-red)', fontWeight: 300 }}>
                {t('hero.brand_philosophy', "La technologie ensuite.")}
              </span>
            </motion.p>

            <motion.div variants={fadeInUp} className="hero-formula-badge">
              <span className="formula-ih">IH</span>
              <span className="formula-plus">+</span>
              <span className="formula-ia">IA</span>
              <span className="formula-eq">=</span>
              <span className="formula-iha">IHA</span>
            </motion.div>

            <motion.p variants={fadeInUp} className="text-lead text-white text-shadow" style={{ maxWidth: '750px', margin: '0 auto 2.5rem', fontSize: '1.15rem', lineHeight: '1.7' }}>
              {t('hero.subtitle', hero.subtitle || "Multipliez votre croissance par l'alliance parfaite de l'Intelligence Humaine (IH) et de l'Intelligence Artificielle (IA). L'écosystème absolu dédié à votre performance.")}
            </motion.p>

            <motion.div variants={fadeInUp} className="hero-ctas">
              <Link to="/diagnostic" className="btn btn-hero-primary">
                {t('diagnostic.start_button', "Démarrer le diagnostic")} <ArrowRight size={18} />
              </Link>
              <Link to="/packs" className="btn btn-hero-secondary">
                {t('home.packs_preview_title', "Packs Métiers")} <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══════ "VOUS RECONNAISSEZ-VOUS ?" ═══════ */}
      <section className="section bg-white">
        <div className="container">
          <motion.div className="text-center mb-5" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={stagger}>
            <motion.div variants={fadeInUp}>
              <span className="accent-title">{t('home.recognize_title', "Vous reconnaissez-vous ?")}</span>
              <h2 className="heading-l" style={{ fontSize: '2.4rem', fontWeight: 900 }}>
                {t('home.recognize_subtitle', "Des problèmes que nous résolvons chaque jour.")}
              </h2>
            </motion.div>
          </motion.div>

          <motion.div className="pain-grid" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={stagger}>
            {painPoints.map(({ icon: Icon, key }) => (
              <motion.div key={key} className="pain-card" variants={fadeInUp}>
                <div className="pain-icon-wrap">
                  <Icon size={24} />
                </div>
                <p>{t(`home.${key}`, key)}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="text-center" style={{ marginTop: '3rem' }} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <Link to="/diagnostic" className="btn">
              {t('diagnostic.start_button', "Démarrer le diagnostic")} <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════ PRESENTATION VIDEO ═══════ */}
      {media.presentationVideo && (
        <section className="section bg-light" style={{ padding: '3.5rem 0' }}>
          <div className="container">
            <div className="text-center mb-4">
              <span className="accent-title">{t('home.presentation_title', "Présentation Officielle")}</span>
              <h2 className="heading-l" style={{ fontSize: '2.2rem', fontWeight: 900, marginTop: '0.3rem', marginBottom: '0.8rem' }}>
                {t('home.presentation_heading', "Découvrez NEXUS Premium Solutions")}
              </h2>
              <p style={{ maxWidth: '640px', margin: '0 auto', color: '#666', fontSize: '1rem', lineHeight: '1.6' }}>
                {t('home.presentation_desc', "Une démonstration visuelle de notre écosystème hybride alliant discernement humain et puissance algorithmique.")}
              </p>
            </div>
            <div className="nexus-video-showcase">
              <div className="nexus-video-frame">
                <video src={media.presentationVideo} controls autoPlay loop muted playsInline></video>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════ AUDIT 360° VISUALIZATION ═══════ */}
      <section className="section bg-white">
        <div className="container">
          <motion.div className="text-center mb-5" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.div variants={fadeInUp}>
              <span className="accent-title">{t('home.audit_title', "Audit 360°")}</span>
              <h2 className="heading-l" style={{ fontSize: '2.4rem', fontWeight: 900 }}>
                {t('home.audit_subtitle', "Une radiographie complète de votre organisation.")}
              </h2>
              <p className="text-lead" style={{ maxWidth: '700px', margin: '0 auto', color: '#555' }}>
                {t('home.audit_desc', "Nous analysons chaque dimension de votre entreprise pour identifier les leviers de performance cachés.")}
              </p>
            </motion.div>
          </motion.div>

          <motion.div className="audit-wheel" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <div className="audit-center">
              <span>ENTREPRISE</span>
            </div>
            <div className="audit-dimensions">
              {auditDimensions.map((dim, i) => (
                <motion.div
                  key={dim}
                  className="audit-dim"
                  variants={fadeInUp}
                  style={{
                    '--angle': `${(i * 360) / auditDimensions.length}deg`,
                    '--delay': `${i * 0.06}s`
                  }}
                >
                  <span>{dim}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="audit-steps">
            {['Analyser', 'Comprendre', 'Prioriser', 'Concevoir', 'Intégrer', 'Déployer', 'Optimiser'].map((step, i) => (
              <div key={step} className="audit-step">
                <span className="audit-step-num">0{i + 1}</span>
                <span className="audit-step-label">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ SUBSIDIARY CARDS ═══════ */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="heading-l" style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '0.6rem' }}>
              {expertises.title || t('home.expertises_title', "Un Seul ADN. 5 Identités Fortes.")}
            </h2>
            <p style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--color-red)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem' }}>
              {expertises.subtitle || t('home.expertises_subtitle', "La Puissance d'un Écosystème Intégré.")}
            </p>
            <p className="text-lead" style={{ maxWidth: '850px', margin: '0 auto', fontSize: '1.05rem', color: '#555' }}>
              {t('home.expertises_desc', "Ne faites plus appel à des prestataires isolés qui ne se comprennent pas. Notre écosystème intègre l'ensemble de vos leviers de performance.")}
            </p>
          </div>

          <div className="grid-2">
            {subsidiaries.map((sub, index) => (
              <motion.div
                key={sub.id || index}
                className="subsidiary-card"
                style={{ '--sub-theme': sub.theme || '#7c0000' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <img src={media.subsidiaryImages?.[sub.id] || sub.image} alt={sub.name} className="sub-card-img" />
                <div className="sub-card-header">
                  <span className="sub-card-num">0{index + 1}</span>
                  <span className="sub-card-name">{sub.name}</span>
                </div>
                <div className="sub-card-body">
                  <div style={{ flex: 1 }}>
                    <h3>{sub.title}</h3>
                    <p>{sub.desc}</p>
                  </div>
                  <Link to={sub.link} className="sub-link">
                    {t('home.discover_expertise', "Découvrir l'expertise")} ➔
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ PACKS MÉTIERS PREVIEW ═══════ */}
      <section className="section bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <span className="accent-title">{t('home.packs_preview_title', "Packs Métiers")}</span>
            <h2 className="heading-l" style={{ fontSize: '2.4rem', fontWeight: 900 }}>
              {t('home.packs_preview_subtitle', "Des solutions composées pour votre secteur d'activité.")}
            </h2>
          </div>
          <div className="packs-preview-grid">
            {[
              { name: t('packs.pack1_name', 'Pack Scale-Up Intégral'), gradient: 'linear-gradient(135deg, #0b132b, #c5a059)', desc: t('packs.pack1_desc', "L'écosystème complet pour structurer, digitaliser et financer votre croissance.") },
              { name: t('packs.pack2_name', 'Pack Transformation Souveraine'), gradient: 'linear-gradient(135deg, #0b132b, #4a0e4e)', desc: t('packs.pack2_desc', "Digitalisez vos opérations, capitalisez votre savoir-faire et accompagnez vos équipes.") },
              { name: t('packs.pack3_name', 'Pack Performance & Résilience'), gradient: 'linear-gradient(135deg, #333333, #1b4d3e)', desc: t('packs.pack3_desc', "Optimisez votre rentabilité, sécurisez votre patrimoine et engagez vos collaborateurs.") },
              { name: t('packs.pack4_name', 'Pack Retail & Phygital'), gradient: 'linear-gradient(135deg, #0b132b, #7c0000)', desc: t('packs.pack4_desc', "Kiosques interactifs, Smart Apps et intégration logicielle pour le commerce physique connecté.") },
            ].map((pack, i) => (
              <motion.div
                key={i}
                className="pack-preview-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="pack-preview-accent" style={{ background: pack.gradient }}></div>
                <div className="pack-preview-content">
                  <span className="pack-preview-num">0{i + 1}</span>
                  <h3>{pack.name}</h3>
                  <p>{pack.desc}</p>
                  <Link to="/packs" className="sub-link">{t('packs.cta_discover', "Découvrir ce Pack")} ➔</Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ APPROACH IHA ═══════ */}
      <section className="section bg-light">
        <div className="container">
          <div className="grid-2 align-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="accent-title">{approach.tagline || t('home.approach_tagline', "Notre Approche")}</span>
              <h2 className="heading-l" style={{ marginBottom: '1.5rem' }}>{approach.title || t('home.approach_title', "Intelligence Hybrid Arborythmique (IHA)")}</h2>
              <p className="text-lead" style={{ marginBottom: '2rem' }}>
                {approach.description || t('home.approach_description', "NEXUS Premium Solutions déploie un véritable Système d'Exploitation d'Entreprise (EOS).")}
              </p>
              <Link to="/adn" className="btn">
                Explorer l'ADN <ArrowRight size={18} />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}>
              <img src={approachImg} alt="NEXUS Strategy" style={{ borderRadius: '10px', boxShadow: '0 20px 50px rgba(0,0,0,0.15)', width: '100%' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════ CTA FINAL ═══════ */}
      <section className="home-cta-final">
        <div className="container text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeInUp} className="heading-l text-white" style={{ marginBottom: '1.5rem' }}>
              {cta.title || t('home.cta_title', "Prêt à transformer votre entreprise ?")}
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-lead" style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '600px', margin: '0 auto 2rem' }}>
              {cta.subtitle || t('home.cta_subtitle', "Rejoignez les organisations qui ont choisi l'excellence hybride.")}
            </motion.p>
            <motion.div variants={fadeInUp} className="hero-ctas">
              <Link to="/contact" className="btn">
                {cta.button_text || t('home.cta_button', "Demander un rendez-vous")} <ArrowRight size={18} />
              </Link>
              <Link to="/diagnostic" className="btn btn-hero-secondary" style={{ background: 'transparent', border: '2px solid rgba(255,255,255,0.4)', color: '#fff' }}>
                {t('diagnostic.start_button', "Démarrer le diagnostic")} <ArrowRight size={18} />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
