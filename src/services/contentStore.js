// src/services/contentStore.js

// Default content for NEXUS Premium Solutions
const DEFAULT_CONTENT = {
  home: {
    hero: {
      tagline: "L'ADN de NEXUS Premium Solutions :",
      title_bold: "IH + IA = IHA",
      title_color: "",
      subtitle: "Multipliez votre croissance par l'alliance parfaite de l'Intelligence Humaine (IH) et de l'Intelligence Artificielle (IA). L'écosystème absolu dédié à votre performance.",
      cta_text: "Découvrir nos Offres",
      cta_link: "/boutique"
    },
    expertises: {
      title: "Un Seul ADN. 5 Identités Fortes.",
      subtitle: "La Puissance d'un Écosystème Intégré."
    },
    approach: {
      tagline: "Notre Approche",
      title: "Intelligence Hybrid Arborythmique (IHA)",
      description: "NEXUS Premium Solutions ne se contente pas d'intégrer des technologies ou de faire du conseil. Nous déployons un véritable Système d'Exploitation d'Entreprise (EOS). En unifiant sous une même bannière nos pôles d'excellence, nous offrons aux dirigeants une capacité d'exécution systémique absolue.",
      image_url: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80"
    },
    cta: {
      title: "Prêt à transformer votre entreprise ?",
      subtitle: "Rejoignez les organisations qui ont choisi l'excellence hybride.",
      button_text: "Demander un rendez-vous"
    },
    subsidiaries: [
      {
        id: 'consulting',
        name: "NEXUS Premium Consulting",
        title: "Vos fondations sont-elles infaillibles ?",
        desc: "Avant d'accélérer, il faut structurer. Nous entrons dans les rouages de votre organisation pour colmater les fuites financières invisibles et redéfinir votre Pricing Power.",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
        link: "/expertises/conseil",
        theme: "var(--theme-consulting)",
        icon: "Target"
      },
      {
        id: 'digital',
        name: "NEXUS Premium Digital",
        title: "Travaillez-vous encore manuellement ?",
        desc: "L'humain s'épuise, l'algorithme exécute. Déploiement logiciel de pointe, création d'interfaces web convertissantes et intégration des Kiosques Interactifs RC Stars.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80",
        link: "/expertises/digital",
        theme: "var(--theme-digital)",
        icon: "Cpu"
      },
      {
        id: 'academy',
        name: "NEXUS Premium Academy",
        title: "Que se passe-t-il si votre meilleur élément part ?",
        desc: "Votre savoir-faire ne doit plus dépendre de la mémoire humaine. Nous extrayons, modélisons et encodons votre expertise interne pour créer votre propre plateforme e-learning (LMS).",
        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
        link: "/expertises/academy",
        theme: "var(--theme-academy)",
        icon: "GraduationCap"
      },
      {
        id: 'capital',
        name: "NEXUS Premium Capital",
        title: "Optimisez-vous réellement vos capitaux ?",
        desc: "Prévoyance, assurances, placements et structuration de dette. Nous vous connectons aux meilleures solutions d'ingénierie financière pour sécuriser vos actifs d'entreprise.",
        image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80",
        link: "/expertises/finance",
        theme: "var(--theme-patrimoine)",
        icon: "Layers"
      },
      {
        id: 'qvt',
        name: "NEXUS Premium QVT",
        title: "Vos équipes performent-elles sans s'épuiser ?",
        desc: "Ergonomie cognitive, prévention des risques psychosociaux (RPS) et cohésion d'équipe. Le bien-être au travail conçu comme un levier stratégique de retour sur investissement social.",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
        link: "/expertises/qvt",
        theme: "var(--theme-qvt)",
        icon: "Shield"
      }
    ]
  },
  about: {
    hero: {
      tagline: "Notre Vision",
      title_bold: "Plus qu'un nom,",
      title_red: "une Connexion.",
      subtitle: "Nexus signifie \"le lien\" en latin. C'est l'essence de NEXUS Premium Solutions : bâtir la connexion parfaite entre votre vision stratégique et son exécution technologique."
    },
    manifesto: {
      quote: "La performance n'est pas le fruit du hasard, mais la conséquence directe d'une architecture de liens cohérente entre stratégie, digital et intelligence hybride.",
      author: "Nahim ROUBACHE — Fondateur NEXUS"
    }
  },
  digital: {
    pole3: {
      title: "Expérience Immersive & Bornes Métiers",
      subtitle: "Le système d'exploitation étendu au monde physique (Edge Computing). Technology partner RC Stars.",
      standard_title: "Standard",
      standard_desc: "Boulangerie, Hôtel, Centre Gaming. (Prise de commande, catalogues).",
      standard_price: "350 € à 500 € HT",
      premium_title: "Premium",
      premium_desc: "Centre Médical, Aéroport, Mairie. (Check-in, prise de RDV, intégration agenda).",
      premium_price: "600 € à 900 € HT",
      prestige_title: "Prestige",
      prestige_desc: "Interface 100% sur mesure, intégrations API complexes, reconnaissance.",
      prestige_price: "Dès 1 000 € HT"
    }
  },
  adn: {
    hero: {
      title: "L'ADN NEXUS : Les 9 Piliers",
      description: "Notre méthodologie unique repose sur 9 piliers fondamentaux pour garantir votre succès."
    },
    pillars: [
      { title: "Vision Stratégique", description: "Clarté et direction pour votre avenir." },
      { title: "Exécution Tactique", description: "Mise en œuvre précise et mesurable." },
      { title: "Innovation Technologique", description: "Intégration des outils de demain." },
      { title: "Capital Humain", description: "Valorisation de vos talents." },
      { title: "Performance Financière", description: "Optimisation de vos ressources." },
      { title: "Sécurité & Résilience", description: "Protection de vos actifs." },
      { title: "Expérience Client", description: "Au centre de nos préoccupations." },
      { title: "Développement Durable", description: "Responsabilité et impact positif." },
      { title: "Amélioration Continue", description: "Adaptation constante au marché." }
    ],
    iha: {
      text: "L'Intelligence Hybride Arborythmique (IHA) fusionne l'intelligence humaine et artificielle."
    }
  },
  consulting: {
    banner: {
      title: "NEXUS Premium Consulting",
      subtitle: "Conseil & Stratégie"
    },
    intro: "Transformez vos défis en opportunités de croissance.",
    auditSteps: [
      { title: "Diagnostic", price: "À partir de 900€", description: "État des lieux complet.", bullets: ["Analyse marché", "Revue processus"] },
      { title: "Stratégie", price: "Sur devis", description: "Plan d'action sur mesure.", bullets: ["Roadmap", "KPIs"] },
      { title: "Déploiement", price: "Sur mesure", description: "Accompagnement terrain.", bullets: ["Formation", "Suivi"] }
    ],
    businessFactory: "Notre Business Factory propulse vos projets innovants."
  },
  academy: {
    banner: { title: "NEXUS Premium Academy", subtitle: "Ingénierie du Savoir" },
    intro: "Formez, transmettez et pérennisez l'expertise de votre entreprise.",
    sections: []
  },
  capital: {
    banner: { title: "NEXUS Premium Capital", subtitle: "Ingénierie Financière" },
    intro: "Optimisez et sécurisez le patrimoine de votre entreprise.",
    sections: []
  },
  qvt: {
    banner: { title: "NEXUS Premium QVT", subtitle: "Performance Humaine & QVT" },
    intro: "Le bien-être de vos équipes au service de la performance globale.",
    sections: []
  },
  cases: {
    hero: { title: "Études de Cas", description: "Découvrez comment nous avons transformé d'autres entreprises." },
    list: [
      { title: "Refonte Digitale", client: "Groupe Alpha", result: "+40% de conversion", description: "Modernisation complète de l'écosystème web." }
    ]
  },
  contact: {
    hero: { title: "Contactez-nous", subtitle: "Parlons de vos projets." },
    labels: { name: "Nom", email: "Email", message: "Message" },
    subjects: ["Consulting", "Digital", "Academy", "Capital", "QVT", "Autre"]
  },
  portal: {
    title: "Portail NEXUS",
    subtitle: "Bienvenue dans votre espace.",
    dna: "Connecté à l'écosystème",
    enterButtonText: "Entrer"
  },
  media: {
    logo: '/logos/nexus-premium.jpg',
    heroVideo: 'https://assets.mixkit.co/videos/preview/mixkit-business-people-walking-in-a-lobby-of-a-large-office-4112-large.mp4', 
    presentationVideo: 'https://assets.mixkit.co/videos/preview/mixkit-global-network-connection-with-nodes-and-lines-41315-large.mp4',
    heroOverlayOpacity: 0.6,
    sectionImages: {
      homeApproach: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80',
      aboutHero: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      aboutStrategy: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
    },
    subsidiaryImages: {
      consulting: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
      digital: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
      academy: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80',
      capital: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=600&q=80',
      qvt: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80'
    },
    subsidiaryVideos: {
      consulting: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-group-of-people-working-together-on-a-desk-4099-large.mp4',
      digital: 'https://assets.mixkit.co/videos/preview/mixkit-futuristic-robotic-arm-working-in-a-laboratory-41487-large.mp4',
      academy: 'https://assets.mixkit.co/videos/preview/mixkit-people-in-a-modern-office-collaborating-4152-large.mp4',
      capital: 'https://assets.mixkit.co/videos/preview/mixkit-financial-graphs-and-charts-on-a-digital-screen-41316-large.mp4',
      qvt: 'https://assets.mixkit.co/videos/preview/mixkit-relaxed-young-woman-working-in-a-sunny-office-4154-large.mp4'
    },
    uploadedMedia: []
  },
  theme: {
    colorRed: '#7c0000',
    colorRedDark: '#5a0000',
    colorBlack: '#0a0a0a',
    colorBlackAlt: '#1a1a1a',
    colorWhiteAlt: '#f5f5f5',
    colorText: '#333333',
    colorTextMuted: '#777777',
    colorBorder: '#e0e0e0',
    themeHub: '#7c0000',
    themeConsulting: '#333333',
    themeDigital: '#0b132b',
    themePatrimoine: '#c5a059',
    themeAcademy: '#4a0e4e',
    themeQvt: '#1b4d3e',
    gradientStart: '#0a0a0a',
    gradientEnd: '#7c0000',
    gradientAngle: '135'
  },
  calculator: {
    poles: [
      { id: 'consulting', name: 'NEXUS Premium Consulting', standard: 900, premium: 1500, prestige: 3000 },
      { id: 'digital', name: 'NEXUS Premium Digital', standard: 500, premium: 900, prestige: 1500 },
      { id: 'academy', name: 'NEXUS Premium Academy', standard: 800, premium: 2500, prestige: 5000 },
      { id: 'capital', name: 'NEXUS Premium Capital', standard: 600, premium: 1200, prestige: 2500 },
      { id: 'qvt', name: 'NEXUS Premium QVT', standard: 500, premium: 1000, prestige: 2000 }
    ]
  },
  products: [
    {
      id: 'kiosque-rcstars',
      name: "Kiosque Interactif RC Stars",
      category: "Équipement",
      priceRange: "4 000 € - 6 000 € HT",
      description: "Totem ou Kiosque Tactile Professionnel de notre partenaire RC Stars. Écran UHD 4K, dalle capacitive. Demande de devis requise pour intégration spécifique.",
      icon: "Smartphone",
      color: "var(--theme-digital)",
      poleExpertise: "digital",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 'interface-premium',
      name: "Interface Métier Premium",
      category: "Logiciel",
      priceRange: "900 € - 2 500 € HT",
      description: "Interface tactile sur-mesure pour Centre Médical, Hôtellerie, Aéroports. Autonomie garantie.",
      icon: "Cpu",
      color: "var(--theme-digital)",
      poleExpertise: "digital",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 'audit-strat',
      name: "Pack Audit Global 3D",
      category: "Conseil",
      priceRange: "1 500 € - 3 500 € HT",
      description: "Analyse systémique du modèle économique, cartographie process, matrice RACI et pricing power.",
      icon: "Building2",
      color: "var(--theme-consulting)",
      poleExpertise: "consulting",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 'credits-lms',
      name: "Pack 100 Crédits IA Academy",
      category: "Academy",
      priceRange: "2 500 € - 5 000 € HT",
      description: "100 Crédits Pédagogiques (Tokens) pour générer et exporter vos formations via IA générative souveraine.",
      icon: "GraduationCap",
      color: "var(--theme-academy)",
      poleExpertise: "academy",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80"
    }
  ]
};

export const getDefaultContent = () => {
  return JSON.parse(JSON.stringify(DEFAULT_CONTENT));
};

function deepMerge(target, source) {
  if (!source) return target;
  const output = { ...target };
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (
        source[key] !== null &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key]) &&
        target[key] &&
        typeof target[key] === 'object' &&
        !Array.isArray(target[key])
      ) {
        output[key] = deepMerge(target[key], source[key]);
      } else if (source[key] !== undefined) {
        output[key] = source[key];
      }
    }
  }
  return output;
}

export const getSiteContent = () => {
  try {
    const raw = localStorage.getItem('nexus_site_content');
    if (!raw) {
      localStorage.setItem('nexus_site_content', JSON.stringify(DEFAULT_CONTENT));
      return DEFAULT_CONTENT;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.home) {
      localStorage.setItem('nexus_site_content', JSON.stringify(DEFAULT_CONTENT));
      return DEFAULT_CONTENT;
    }
    const merged = deepMerge(DEFAULT_CONTENT, parsed);
    if (!Array.isArray(merged.home?.subsidiaries) || merged.home.subsidiaries.length === 0) {
      merged.home = merged.home || {};
      merged.home.subsidiaries = DEFAULT_CONTENT.home.subsidiaries;
    }
    if (!Array.isArray(merged.products) || merged.products.length === 0) {
      merged.products = DEFAULT_CONTENT.products;
    }
    if (!Array.isArray(merged.calculator?.poles)) {
      merged.calculator = DEFAULT_CONTENT.calculator;
    }
    if (!merged?.about?.manifesto?.author || !merged.about.manifesto.author.includes('Nahim ROUBACHE')) {
      merged.about = merged.about || {};
      merged.about.manifesto = merged.about.manifesto || {};
      merged.about.manifesto.author = "Nahim ROUBACHE — Fondateur NEXUS";
      localStorage.setItem('nexus_site_content', JSON.stringify(merged));
    }
    return merged;
  } catch (e) {
    console.error('Error reading nexus_site_content, falling back to default:', e);
    return DEFAULT_CONTENT;
  }
};

export const updateSiteContent = (newContent) => {
  try {
    localStorage.setItem('nexus_site_content', JSON.stringify(newContent));
  } catch (e) {
    console.error('Error saving content:', e);
  }
  window.dispatchEvent(new Event('nexus_content_update'));
};

export const getSiteStatistics = () => {
  const orders = JSON.parse(localStorage.getItem('nexus_checkout') || '[]');
  const rdvs = JSON.parse(localStorage.getItem('nexus_rdv') || '[]');

  const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrdersCount = orders.length;
  const totalContactsCount = rdvs.length;

  const trafficData = {
    visitors: 1420 + totalContactsCount * 12,
    pageViews: 4890 + totalContactsCount * 30,
    bounceRate: "42.5%",
    avgDuration: "3m 14s",
    salesTotal: totalSales,
    ordersCount: totalOrdersCount,
    contactsCount: totalContactsCount
  };

  return trafficData;
};

export const applyThemeColors = (theme) => {
  if (!theme) return;
  const root = document.documentElement;
  
  if (theme.colorRed) root.style.setProperty('--color-red', theme.colorRed);
  if (theme.colorRedDark) root.style.setProperty('--color-red-dark', theme.colorRedDark);
  if (theme.colorBlack) root.style.setProperty('--color-black', theme.colorBlack);
  if (theme.colorBlackAlt) root.style.setProperty('--color-black-alt', theme.colorBlackAlt);
  if (theme.colorWhiteAlt) root.style.setProperty('--color-white-alt', theme.colorWhiteAlt);
  if (theme.colorText) root.style.setProperty('--color-text', theme.colorText);
  if (theme.colorTextMuted) root.style.setProperty('--color-text-muted', theme.colorTextMuted);
  if (theme.colorBorder) root.style.setProperty('--color-border', theme.colorBorder);
  
  if (theme.themeHub) root.style.setProperty('--theme-hub', theme.themeHub);
  if (theme.themeConsulting) root.style.setProperty('--theme-consulting', theme.themeConsulting);
  if (theme.themeDigital) root.style.setProperty('--theme-digital', theme.themeDigital);
  if (theme.themePatrimoine) root.style.setProperty('--theme-patrimoine', theme.themePatrimoine);
  if (theme.themeAcademy) root.style.setProperty('--theme-academy', theme.themeAcademy);
  if (theme.themeQvt) root.style.setProperty('--theme-qvt', theme.themeQvt);
};

export const uploadMedia = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target.result;
      const mediaItem = {
        id: 'media_' + Date.now(),
        name: file.name,
        dataUrl: dataUrl,
        type: file.type,
        uploadDate: new Date().toISOString()
      };
      
      const content = getSiteContent();
      if (!content.media) {
        content.media = { uploadedMedia: [] };
      }
      if (!content.media.uploadedMedia) {
        content.media.uploadedMedia = [];
      }
      content.media.uploadedMedia.push(mediaItem);
      updateSiteContent(content);
      resolve(mediaItem);
    };
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

export const deleteMedia = (id) => {
  const content = getSiteContent();
  if (content.media && content.media.uploadedMedia) {
    content.media.uploadedMedia = content.media.uploadedMedia.filter(m => m.id !== id);
    updateSiteContent(content);
  }
};
