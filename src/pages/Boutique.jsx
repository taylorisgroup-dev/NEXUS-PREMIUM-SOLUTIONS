import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSiteContent } from '../services/contentStore';
import { 
  Building2, Cpu, GraduationCap, Layers, Shield, Smartphone, 
  Target, X, Check, Calculator, ArrowRight, ChevronRight, Users, Briefcase
} from 'lucide-react';
import './Boutique.css';

const IconByName = ({ name, ...props }) => {
  const icons = {
    Building2, Cpu, GraduationCap, Layers, Shield, Smartphone, Target
  };
  const Icon = icons[name] || Target;
  return <Icon {...props} />;
};

const EXPERTISE_COLORS = {
  consulting: '#333333',
  digital: '#0b132b',
  capital: '#c5a059',
  academy: '#4a0e4e',
  qvt: '#1b4d3e'
};

const INITIAL_QUOTE_FORM = {
  fullName: '',
  company: '',
  email: '',
  phone: '',
  axes: [],
  message: ''
};

export default function Boutique() {
  const navigate = useNavigate();
  const [content, setContent] = useState(getSiteContent());
  const [activeCategory, setActiveCategory] = useState('Tous');
  
  // Quote Drawer State
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quoteForm, setQuoteForm] = useState(INITIAL_QUOTE_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Calculator State
  const [calcSelections, setCalcSelections] = useState({});
  const [employees, setEmployees] = useState(50);
  const [caRange, setCaRange] = useState('1M-5M €');

  useEffect(() => {
    const handleContentUpdate = () => setContent(getSiteContent());
    window.addEventListener('nexus_content_update', handleContentUpdate);
    return () => window.removeEventListener('nexus_content_update', handleContentUpdate);
  }, []);

  const products = content.products || [];
  const categories = ['Tous', ...new Set(products.map(p => p.category))];
  
  const filteredProducts = activeCategory === 'Tous' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const openQuoteDrawer = (product) => {
    setSelectedProduct(product);
    setQuoteForm({ ...INITIAL_QUOTE_FORM, axes: product?.poleExpertise ? [product.poleExpertise] : [] });
    setIsQuoteDrawerOpen(true);
    setIsSubmitted(false);
  };

  const closeQuoteDrawer = () => {
    setIsQuoteDrawerOpen(false);
    setTimeout(() => setSelectedProduct(null), 300);
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const currentOrders = JSON.parse(localStorage.getItem('nexus_checkout') || '[]');
    currentOrders.push({
      date: new Date().toISOString(),
      clientInfo: {
        fullName: quoteForm.fullName,
        company: quoteForm.company,
        email: quoteForm.email,
        phone: quoteForm.phone
      },
      product: selectedProduct?.name || 'Estimation sur-mesure',
      selectedAxes: quoteForm.axes,
      status: 'nouveau',
      notes: quoteForm.message,
      estimatedTotal: selectedProduct ? null : calculateTotal()
    });
    localStorage.setItem('nexus_checkout', JSON.stringify(currentOrders));
    setIsSubmitted(true);
    setTimeout(() => closeQuoteDrawer(), 2500);
  };

  const handleAxeToggle = (axeId) => {
    setQuoteForm(prev => ({
      ...prev,
      axes: prev.axes.includes(axeId) 
        ? prev.axes.filter(a => a !== axeId) 
        : [...prev.axes, axeId]
    }));
  };

  const handleRdvClick = (axis = '') => {
    navigate(`/contact${axis ? `?sujet=${axis}` : ''}`);
  };

  // Calculator Logic
  const calculatorData = content.calculator?.poles || [];
  
  const togglePole = (poleId) => {
    setCalcSelections(prev => {
      const next = { ...prev };
      if (next[poleId]) {
        delete next[poleId];
      } else {
        next[poleId] = 'standard';
      }
      return next;
    });
  };

  const setTier = (poleId, tier) => {
    setCalcSelections(prev => ({ ...prev, [poleId]: tier }));
  };

  const calculateTotal = () => {
    let subtotal = 0;
    Object.entries(calcSelections).forEach(([poleId, tier]) => {
      const pole = calculatorData.find(p => p.id === poleId);
      if (pole && pole[tier]) subtotal += pole[tier];
    });

    let multiplier = 1;
    if (employees < 10) multiplier = 0.8;
    else if (employees >= 10 && employees <= 50) multiplier = 1;
    else if (employees > 50 && employees <= 200) multiplier = 1.2;
    else multiplier = 1.5;

    return Math.round(subtotal * multiplier);
  };

  return (
    <div className="boutique-page">
      {/* Header */}
      <section className="boutique-hero">
        {content.media?.heroVideo && (
          <video 
            className="boutique-hero-video" 
            autoPlay 
            loop 
            muted 
            playsInline
          >
            <source src={content.media.heroVideo} type="video/mp4" />
          </video>
        )}
        <div className="boutique-hero-overlay"></div>
        <div className="container relative z-10">
          <h1 className="hero-title">NEXUS Premium Solutions</h1>
          <p className="hero-subtitle">Découvrez nos prestations et solutions. Demandez votre devis personnalisé.</p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="category-bar">
        <div className="container">
          <div className="filter-pills">
            {categories.map(cat => (
              <button 
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section">
        <div className="container">
          <div className="products-grid">
            {filteredProducts.map(product => {
              const accentColor = EXPERTISE_COLORS[product.poleExpertise] || '#0a0a0a';
              
              return (
                <div 
                  className="product-card" 
                  key={product.id}
                  style={{ borderTop: `4px solid ${accentColor}` }}
                >
                  <div className="product-image-container">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="product-image" />
                    ) : (
                      <div 
                        className="product-placeholder" 
                        style={{ background: `linear-gradient(135deg, ${accentColor}dd, ${accentColor}88)` }}
                      >
                        <IconByName name={product.icon} size={48} color="#ffffff" />
                      </div>
                    )}
                  </div>
                  
                  <div className="product-content">
                    <div className="product-header">
                      <span 
                        className="product-category"
                        style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
                      >
                        {product.category}
                      </span>
                    </div>
                    
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price" style={{ color: accentColor }}>{product.priceRange}</p>
                    <p className="product-desc">{product.description}</p>
                    
                    <div className="product-actions">
                      <button 
                        className="btn-devis" 
                        onClick={() => openQuoteDrawer(product)}
                        style={{ backgroundColor: accentColor }}
                      >
                        Demander un devis
                      </button>
                      <button 
                        className="btn-rdv" 
                        onClick={() => handleRdvClick(product.poleExpertise)}
                        style={{ borderColor: accentColor, color: accentColor }}
                      >
                        Prendre RDV
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="calculator-section">
        <div className="container">
          <div className="calculator-header">
            <Calculator size={48} className="calc-icon" />
            <h2>Estimez votre investissement</h2>
            <p>Configurez votre accompagnement sur-mesure et obtenez une estimation instantanée.</p>
          </div>

          <div className="calculator-grid">
            {/* Steps Column */}
            <div className="calc-steps">
              <div className="calc-step-card">
                <h3>1. Sélectionnez vos pôles d'expertise</h3>
                <div className="poles-selection">
                  {calculatorData.map(pole => {
                    const isSelected = !!calcSelections[pole.id];
                    const accentColor = EXPERTISE_COLORS[pole.id] || 'var(--color-black)';
                    return (
                      <div 
                        key={pole.id} 
                        className={`pole-checkbox ${isSelected ? 'selected' : ''}`}
                        onClick={() => togglePole(pole.id)}
                        style={isSelected ? { borderColor: accentColor, backgroundColor: `${accentColor}08` } : {}}
                      >
                        <div 
                          className="checkbox-indicator"
                          style={isSelected ? { backgroundColor: accentColor, borderColor: accentColor } : {}}
                        >
                          {isSelected && <Check size={16} />}
                        </div>
                        <span>{pole.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {Object.keys(calcSelections).length > 0 && (
                <div className="calc-step-card">
                  <h3>2. Choisissez votre niveau d'accompagnement</h3>
                  <div className="tiers-selection">
                    {Object.keys(calcSelections).map(poleId => {
                      const pole = calculatorData.find(p => p.id === poleId);
                      const currentTier = calcSelections[poleId];
                      const accentColor = EXPERTISE_COLORS[poleId] || 'var(--color-black)';
                      return (
                        <div key={poleId} className="tier-group">
                          <h4 style={{ color: accentColor }}>{pole.name}</h4>
                          <div className="tier-options">
                            {['standard', 'premium', 'prestige'].map(tier => (
                              <button
                                key={tier}
                                className={`tier-btn ${currentTier === tier ? 'active' : ''}`}
                                onClick={() => setTier(poleId, tier)}
                                style={currentTier === tier ? { borderColor: accentColor, backgroundColor: `${accentColor}08` } : {}}
                              >
                                <span className="tier-name">{tier === 'standard' ? 'Standard' : tier === 'premium' ? 'Premium' : 'Prestige'}</span>
                                <span className="tier-price" style={{ color: accentColor }}>{pole[tier]} € HT</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="calc-step-card">
                <h3>3. Paramètres de l'entreprise</h3>
                <div className="params-selection">
                  <div className="param-group">
                    <label>
                      <Users size={18} /> Nombre de collaborateurs : <span>{employees}</span>
                    </label>
                    <input 
                      type="range" min="1" max="500" value={employees} 
                      onChange={(e) => setEmployees(parseInt(e.target.value))} 
                    />
                  </div>
                  <div className="param-group">
                    <label>
                      <Briefcase size={18} /> Tranche de CA annuel
                    </label>
                    <select value={caRange} onChange={(e) => setCaRange(e.target.value)}>
                      <option>&lt; 500K €</option>
                      <option>500K-1M €</option>
                      <option>1M-5M €</option>
                      <option>5M-20M €</option>
                      <option>&gt; 20M €</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Column */}
            <div className="calc-results-wrap">
              <div className="calc-results">
                <h3>Votre estimation</h3>
                
                {Object.keys(calcSelections).length === 0 ? (
                  <div className="empty-results">
                    Sélectionnez au moins un pôle d'expertise pour voir votre estimation.
                  </div>
                ) : (
                  <>
                    <ul className="results-list">
                      {Object.entries(calcSelections).map(([poleId, tier]) => {
                        const pole = calculatorData.find(p => p.id === poleId);
                        const accentColor = EXPERTISE_COLORS[poleId] || '#fff';
                        return (
                          <li key={poleId}>
                            <span>
                              <span style={{display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: accentColor, marginRight: '8px'}}></span>
                              {pole.name} ({tier})
                            </span>
                            <span>{pole[tier]} € HT</span>
                          </li>
                        );
                      })}
                    </ul>
                    <div className="results-divider"></div>
                    <div className="results-total">
                      <span>Total estimé HT *</span>
                      <span className="total-amount">{calculateTotal()} €</span>
                    </div>
                    <p className="results-disclaimer">* Cette estimation tient compte d'un coefficient lié à la taille de votre entreprise ({employees} collab.).</p>
                    
                    <button 
                      className="btn-results-cta"
                      onClick={() => openQuoteDrawer(null)}
                    >
                      Recevoir mon devis personnalisé <ArrowRight size={18} />
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bottom-cta-section">
        <div className="container">
          <h2>Une question ? Parlons de votre projet.</h2>
          <button className="btn-primary-large" onClick={() => handleRdvClick()}>
            Prendre rendez-vous
          </button>
        </div>
      </section>

      {/* Quote Drawer */}
      {isQuoteDrawerOpen && (
        <div className="drawer-overlay" onClick={closeQuoteDrawer}>
          <div className="drawer-content" onClick={e => e.stopPropagation()}>
            <div className="drawer-header">
              <h2>Demander un devis</h2>
              <button className="close-btn" onClick={closeQuoteDrawer}><X size={24} /></button>
            </div>
            
            <div className="drawer-body">
              {isSubmitted ? (
                <div className="success-message">
                  <div className="success-icon-wrap"><Check size={40} /></div>
                  <h3>Demande envoyée !</h3>
                  <p>Notre équipe reviendra vers vous dans les plus brefs délais avec une proposition sur-mesure.</p>
                </div>
              ) : (
                <form className="quote-form" onSubmit={handleQuoteSubmit}>
                  {selectedProduct && (
                    <div className="form-group prefilled-product">
                      <label>Produit / Service sélectionné</label>
                      <div className="product-chip" style={{ color: EXPERTISE_COLORS[selectedProduct.poleExpertise] || 'var(--color-black)' }}>
                        {selectedProduct.name}
                      </div>
                    </div>
                  )}

                  {!selectedProduct && (
                    <div className="form-group prefilled-product">
                      <label>Estimation calculée</label>
                      <div className="product-chip">
                        Total estimé : {calculateTotal()} € HT
                      </div>
                    </div>
                  )}

                  <div className="form-row">
                    <div className="form-group">
                      <label>Nom complet *</label>
                      <input type="text" required value={quoteForm.fullName} onChange={e => setQuoteForm({...quoteForm, fullName: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Société</label>
                      <input type="text" value={quoteForm.company} onChange={e => setQuoteForm({...quoteForm, company: e.target.value})} />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Email *</label>
                      <input type="email" required value={quoteForm.email} onChange={e => setQuoteForm({...quoteForm, email: e.target.value})} />
                    </div>
                    <div className="form-group">
                      <label>Téléphone</label>
                      <input type="tel" value={quoteForm.phone} onChange={e => setQuoteForm({...quoteForm, phone: e.target.value})} />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Axes d'intérêt</label>
                    <div className="axes-grid">
                      {content.home?.subsidiaries?.map(sub => {
                        const isSelected = quoteForm.axes.includes(sub.id);
                        const accentColor = EXPERTISE_COLORS[sub.id] || 'var(--color-black)';
                        return (
                          <div 
                            key={sub.id} 
                            className={`axe-chip ${isSelected ? 'selected' : ''}`}
                            onClick={() => handleAxeToggle(sub.id)}
                            style={isSelected ? { backgroundColor: accentColor, borderColor: accentColor, color: '#fff' } : {}}
                          >
                            {sub.name}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Message / Précisions</label>
                    <textarea 
                      rows={4} 
                      value={quoteForm.message} 
                      onChange={e => setQuoteForm({...quoteForm, message: e.target.value})}
                      placeholder="Décrivez brièvement votre besoin..."
                    />
                  </div>

                  <button type="submit" className="submit-quote-btn">
                    Envoyer ma demande
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
