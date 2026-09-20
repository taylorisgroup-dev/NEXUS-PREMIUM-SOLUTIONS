import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Lock, FileText, ShoppingBag, Database, Layout, BarChart3, Save, RotateCcw,
  Plus, Trash2, ChevronUp, ChevronDown, Upload, Palette, Image, Eye, Download,
  Filter, Search, Edit, X, Check, Mail, Phone, Calendar, ArrowRight, MessageSquare,
  Clock, Archive, CheckCircle, AlertCircle, Target, Cpu, GraduationCap, Layers, Shield, Building2, Package
} from 'lucide-react';
import { getSiteContent, updateSiteContent, getSiteStatistics, applyThemeColors, getDefaultContent, uploadMedia, deleteMedia } from '../services/contentStore';
import './Admin.css';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend, PieChart, Pie, Cell, AreaChart, Area, ResponsiveContainer } from 'recharts';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [content, setContent] = useState(null);
  const [stats, setStats] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [orders, setOrders] = useState([]);
  
  // Media upload state
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Status mapping
  const contactStatusColors = {
    'Nouveau': '#3b82f6',
    'En cours': '#f59e0b',
    'Traité': '#10b981',
    'Archivé': '#6b7280'
  };

  const orderStatusColors = {
    'Nouveau': '#3b82f6',
    'Devis envoyé': '#8b5cf6',
    'RDV planifié': '#ec4899',
    'En négociation': '#f59e0b',
    'Validé': '#10b981',
    'Archivé': '#6b7280'
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const loadData = () => {
    const loadedContent = getSiteContent();
    if (!loadedContent.theme.gradientStart) {
      loadedContent.theme.gradientStart = '#111827';
      loadedContent.theme.gradientEnd = '#3b82f6';
      loadedContent.theme.gradientAngle = '135deg';
    }
    setContent(loadedContent);
    setStats(getSiteStatistics());
    setContacts(JSON.parse(localStorage.getItem('nexus_rdv') || '[]'));
    setOrders(JSON.parse(localStorage.getItem('nexus_checkout') || '[]'));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'nexus_premium_2026') {
      setIsAuthenticated(true);
    } else {
      alert('Mot de passe incorrect');
    }
  };

  const handleSaveContent = () => {
    if (!content) return;
    updateSiteContent(content);
    if (content.theme) {
      applyThemeColors(content.theme);
      // Apply gradient variables
      const root = document.documentElement;
      if (content.theme.gradientStart) root.style.setProperty('--gradient-start', content.theme.gradientStart);
      if (content.theme.gradientEnd) root.style.setProperty('--gradient-end', content.theme.gradientEnd);
      if (content.theme.gradientAngle) root.style.setProperty('--gradient-angle', content.theme.gradientAngle);
    }
    alert('Modifications sauvegardées avec succès !');
  };

  const handleResetContent = () => {
    if (window.confirm('Voulez-vous vraiment restaurer le contenu par défaut ?')) {
      const defaultData = getDefaultContent();
      setContent(defaultData);
      updateSiteContent(defaultData);
      applyThemeColors(defaultData.theme);
      alert('Contenu restauré.');
    }
  };

  const handleChange = (path, value) => {
    setContent(prev => {
      const newContent = JSON.parse(JSON.stringify(prev));
      let current = newContent;
      const keys = path.split('.');
      const lastKey = keys.pop();
      for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        if (current[key] === undefined) {
           const nextKey = keys[i+1] || lastKey;
           current[key] = isNaN(nextKey) ? {} : [];
        }
        current = current[key];
      }
      current[lastKey] = value;
      return newContent;
    });
  };

  // Drag and Drop Handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      await processFileUpload(files[0]);
    }
  };

  const processFileUpload = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      await uploadMedia(file);
      setContent(getSiteContent()); // reload content
    } catch (err) {
      alert("Erreur lors de l'upload");
    }
    setUploading(false);
  };

  // --- Sub-components for Tabs ---

  const renderDashboard = () => {
    const recentActivity = [
      ...contacts.map(c => ({ ...c, type: 'contact', dateObj: new Date(c.date) })),
      ...orders.map(o => ({ ...o, type: 'order', dateObj: new Date(o.date) }))
    ].sort((a, b) => b.dateObj - a.dateObj).slice(0, 10);

    // Generate sample chart data
    const monthlyOrders = [
      { name: 'Jan', orders: 12 }, { name: 'Fév', orders: 19 }, { name: 'Mar', orders: 15 },
      { name: 'Avr', orders: 22 }, { name: 'Mai', orders: 28 }, { name: 'Juin', orders: 35 },
      { name: 'Juil', orders: Math.max(5, orders.length * 2) }, { name: 'Août', orders: orders.length }
    ];

    const poleDistribution = [
      { name: 'Consulting', value: 35 },
      { name: 'Digital', value: 40 },
      { name: 'Academy', value: 15 },
      { name: 'Capital', value: 5 },
      { name: 'QVT', value: 5 }
    ];

    const revenueTrend = [
      { name: 'S1', revenue: 4000 }, { name: 'S2', revenue: 8000 }, { name: 'S3', revenue: 6500 },
      { name: 'S4', revenue: 12000 }, { name: 'S5', revenue: 15000 }, { name: 'S6', revenue: stats?.salesTotal || 20000 }
    ];

    return (
      <div className="admin-dashboard">
        <h2><BarChart3 className="admin-icon-heading" /> Vue d'ensemble</h2>
        
        <div className="admin-stats-grid premium">
          <div className="admin-stat-card premium-card">
            <div className="stat-icon"><Target size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">Visiteurs (est.)</div>
              <div className="stat-value">{stats?.visitors?.toLocaleString()}</div>
            </div>
          </div>
          <div className="admin-stat-card premium-card">
            <div className="stat-icon"><Eye size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">Pages Vues (est.)</div>
              <div className="stat-value">{stats?.pageViews?.toLocaleString()}</div>
            </div>
          </div>
          <div className="admin-stat-card premium-card">
            <div className="stat-icon"><MessageSquare size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">Nb Demandes</div>
              <div className="stat-value">{stats?.contactsCount}</div>
            </div>
          </div>
          <div className="admin-stat-card premium-card">
            <div className="stat-icon"><Package size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">Nb Devis</div>
              <div className="stat-value">{stats?.ordersCount}</div>
            </div>
          </div>
          <div className="admin-stat-card premium-card highlight">
            <div className="stat-icon"><Database size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">CA Estimatif</div>
              <div className="stat-value">{stats?.salesTotal?.toLocaleString()} €</div>
            </div>
          </div>
          <div className="admin-stat-card premium-card">
            <div className="stat-icon"><Clock size={24} /></div>
            <div className="stat-info">
              <div className="stat-title">Taux de Conv.</div>
              <div className="stat-value">{stats?.bounceRate}</div>
            </div>
          </div>
        </div>

        <div className="admin-charts-grid">
          <div className="admin-chart-card">
            <h3>Commandes par Mois</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyOrders} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip cursor={{fill: '#f3f4f6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                  <Bar dataKey="orders" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="admin-chart-card">
            <h3>Répartition par Pôle</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={poleDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {poleDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="admin-chart-card full-width">
            <h3>Tendance du Chiffre d'Affaires Estimé</h3>
            <div className="chart-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueTrend} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                  <Area type="monotone" dataKey="revenue" stroke="#10b981" fillOpacity={1} fill="url(#colorRevenue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="admin-dashboard-actions" style={{marginTop: '32px'}}>
          <button className="admin-btn-secondary" onClick={() => exportCsv(contacts, 'contacts.csv')}>
            <Download size={16} /> Exporter Contacts (CSV)
          </button>
          <button className="admin-btn-secondary" onClick={() => exportCsv(orders, 'devis.csv')}>
            <Download size={16} /> Exporter Devis (CSV)
          </button>
        </div>

        <div className="admin-recent-activity">
          <h3>Activité Récente</h3>
          <div className="activity-list">
            {recentActivity.length === 0 ? <p>Aucune activité récente.</p> : recentActivity.map((act, i) => (
              <div key={i} className="activity-item">
                <div className="activity-icon">
                  {act.type === 'contact' ? <MessageSquare size={20} color="#3b82f6" /> : <ShoppingBag size={20} color="#8b5cf6" />}
                </div>
                <div className="activity-details">
                  <strong>{act.name}</strong> a soumis une {act.type === 'contact' ? 'demande de contact' : 'demande de devis'}
                  <div className="activity-meta">{new Date(act.date).toLocaleString()} - {act.company || act.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderContentCMS = () => {
    return (
      <div className="admin-cms">
        <div className="admin-header-actions">
          <h2><FileText className="admin-icon-heading" /> Gestion du Contenu</h2>
        </div>

        <details className="admin-cms-section">
          <summary>Portail d'entrée</summary>
          <div className="admin-form-group">
            <label>Titre</label>
            <input type="text" value={content.portal.title} onChange={e => handleChange('portal.title', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Sous-titre</label>
            <input type="text" value={content.portal.subtitle} onChange={e => handleChange('portal.subtitle', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Texte ADN</label>
            <input type="text" value={content.portal.dna} onChange={e => handleChange('portal.dna', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Texte Bouton</label>
            <input type="text" value={content.portal.enterButtonText} onChange={e => handleChange('portal.enterButtonText', e.target.value)} />
          </div>
        </details>

        <details className="admin-cms-section">
          <summary>Page Accueil</summary>
          <h4>Hero Section</h4>
          <div className="admin-form-group">
            <label>Tagline</label>
            <input type="text" value={content.home.hero.tagline} onChange={e => handleChange('home.hero.tagline', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Titre (Gras)</label>
            <input type="text" value={content.home.hero.title_bold} onChange={e => handleChange('home.hero.title_bold', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Sous-titre</label>
            <textarea value={content.home.hero.subtitle} onChange={e => handleChange('home.hero.subtitle', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Texte CTA</label>
            <input type="text" value={content.home.hero.cta_text} onChange={e => handleChange('home.hero.cta_text', e.target.value)} />
          </div>
          
          <h4>Approche</h4>
          <div className="admin-form-group">
            <label>Tagline</label>
            <input type="text" value={content.home.approach.tagline} onChange={e => handleChange('home.approach.tagline', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Titre</label>
            <input type="text" value={content.home.approach.title} onChange={e => handleChange('home.approach.title', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Description</label>
            <textarea value={content.home.approach.description} onChange={e => handleChange('home.approach.description', e.target.value)} />
          </div>

          <h4>Call to Action Footer</h4>
          <div className="admin-form-group">
            <label>Titre</label>
            <input type="text" value={content.home.cta.title} onChange={e => handleChange('home.cta.title', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Sous-titre</label>
            <input type="text" value={content.home.cta.subtitle} onChange={e => handleChange('home.cta.subtitle', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Texte Bouton</label>
            <input type="text" value={content.home.cta.button_text} onChange={e => handleChange('home.cta.button_text', e.target.value)} />
          </div>
        </details>

        <details className="admin-cms-section">
          <summary>Les 5 Filiales (Accueil)</summary>
          {content.home.subsidiaries.map((sub, idx) => (
            <div key={sub.id} style={{marginBottom: '20px', padding: '15px', border: '1px solid var(--color-border)', borderRadius: '8px'}}>
              <h5>{sub.name}</h5>
              <div className="admin-form-group">
                <label>Nom</label>
                <input type="text" value={sub.name} onChange={e => handleChange(`home.subsidiaries.${idx}.name`, e.target.value)} />
              </div>
              <div className="admin-form-group">
                <label>Accroche</label>
                <input type="text" value={sub.title} onChange={e => handleChange(`home.subsidiaries.${idx}.title`, e.target.value)} />
              </div>
              <div className="admin-form-group">
                <label>Description</label>
                <textarea value={sub.desc} onChange={e => handleChange(`home.subsidiaries.${idx}.desc`, e.target.value)} />
              </div>
            </div>
          ))}
        </details>

        <details className="admin-cms-section">
          <summary>Page Vision (About)</summary>
          <div className="admin-form-group">
            <label>Tagline</label>
            <input type="text" value={content.about.hero.tagline} onChange={e => handleChange('about.hero.tagline', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Titre (Partie 1)</label>
            <input type="text" value={content.about.hero.title_bold} onChange={e => handleChange('about.hero.title_bold', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Titre (Partie 2 - Couleur)</label>
            <input type="text" value={content.about.hero.title_red} onChange={e => handleChange('about.hero.title_red', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Sous-titre</label>
            <textarea value={content.about.hero.subtitle} onChange={e => handleChange('about.hero.subtitle', e.target.value)} />
          </div>
          <h4>Manifesto</h4>
          <div className="admin-form-group">
            <label>Citation</label>
            <textarea value={content.about.manifesto.quote} onChange={e => handleChange('about.manifesto.quote', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>Auteur</label>
            <input type="text" value={content.about.manifesto.author} onChange={e => handleChange('about.manifesto.author', e.target.value)} />
          </div>
        </details>
      </div>
    );
  };

  const VisualMediaSelector = ({ label, path, currentValue }) => {
    const mediaList = content.media?.uploadedMedia || [];
    const [showGrid, setShowGrid] = useState(false);

    return (
      <div className="admin-media-selector">
        <label>{label}</label>
        <div className="media-selector-preview">
          {currentValue && (currentValue.endsWith('.mp4') ? (
            <video src={currentValue} style={{height: '60px', width: '100px', objectFit:'cover', borderRadius:'4px', backgroundColor:'#000'}} />
          ) : (
            <img src={currentValue} alt="" style={{height: '60px', width: '100px', objectFit:'cover', borderRadius:'4px', backgroundColor:'#eee'}} />
          ))}
          <div style={{flex:1, display:'flex', gap:'8px'}}>
            <input type="text" value={currentValue || ''} onChange={(e) => handleChange(path, e.target.value)} placeholder="URL de l'image/vidéo" />
            <button className="admin-btn-secondary" onClick={() => setShowGrid(!showGrid)}>
              {showGrid ? 'Masquer Bibliothèque' : 'Parcourir'}
            </button>
          </div>
        </div>
        {showGrid && (
          <div className="media-selector-grid-wrapper">
            <div className="media-selector-grid">
              {mediaList.map(m => (
                <div key={m.id} className="media-selector-item" onClick={() => { handleChange(path, m.dataUrl); setShowGrid(false); }}>
                  {m.type.startsWith('video') ? (
                    <video src={m.dataUrl} className="media-thumbnail" />
                  ) : (
                    <img src={m.dataUrl} alt={m.name} className="media-thumbnail" />
                  )}
                  <div className="media-selector-name">{m.name}</div>
                </div>
              ))}
              {mediaList.length === 0 && <p style={{gridColumn: '1/-1', textAlign:'center', color:'#6b7280', padding:'20px'}}>Aucun média disponible. Uploadez-en d'abord.</p>}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMedia = () => {
    const handleDeleteMedia = (id) => {
      if (window.confirm("Supprimer ce média ?")) {
        deleteMedia(id);
        setContent(getSiteContent());
      }
    };

    const mediaList = content.media?.uploadedMedia || [];

    return (
      <div className="admin-media">
        <div className="admin-header-actions">
          <h2><Image className="admin-icon-heading" /> Médias & Visuels</h2>
        </div>

        <div 
          className={`admin-upload-zone ${isDragging ? 'dragging' : ''}`}
          onClick={() => fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <Upload size={48} color="var(--color-text-muted)" />
          <p>Cliquez ou glissez un fichier ici pour l'uploader</p>
          <input type="file" ref={fileInputRef} onChange={(e) => processFileUpload(e.target.files[0])} accept="image/*,video/*" style={{display:'none'}} />
          {uploading && <p className="upload-progress">Upload en cours...</p>}
        </div>

        <h3>Bibliothèque de médias ({mediaList.length})</h3>
        <div className="admin-media-grid">
          {mediaList.map(m => (
            <div key={m.id} className="admin-media-item">
              {m.type.startsWith('video') ? (
                <video src={m.dataUrl} className="media-thumbnail" />
              ) : (
                <img src={m.dataUrl} alt={m.name} className="media-thumbnail" />
              )}
              <div className="media-item-info">
                <span className="media-name" title={m.name}>{m.name}</span>
                <button className="media-del-btn" onClick={() => handleDeleteMedia(m.id)}><Trash2 size={14}/></button>
              </div>
              <button className="admin-btn-secondary" style={{width:'100%', marginTop:'5px', fontSize:'11px'}} onClick={() => {
                navigator.clipboard.writeText(m.dataUrl);
                alert("URL copiée !");
              }}>Copier URL</button>
            </div>
          ))}
          {mediaList.length === 0 && <p>Aucun média uploadé.</p>}
        </div>

        <h3 style={{marginTop:'30px'}}>Assignations globales</h3>
        <div className="admin-media-assignments">
          <VisualMediaSelector label="Logo du site" path="media.logo" currentValue={content.media.logo} />
          <VisualMediaSelector label="Vidéo d'arrière-plan Hero" path="media.heroVideo" currentValue={content.media.heroVideo} />
          <VisualMediaSelector label="Vidéo de présentation (Accueil)" path="media.presentationVideo" currentValue={content.media.presentationVideo || ''} />
          
          <h4 style={{marginTop:'20px', marginBottom:'16px', color:'#374151', borderBottom:'1px solid #e5e7eb', paddingBottom:'8px'}}>Images des Sections</h4>
          <VisualMediaSelector label="Accueil - Approche" path="media.sectionImages.homeApproach" currentValue={content.media.sectionImages.homeApproach} />
          <VisualMediaSelector label="Vision - Hero" path="media.sectionImages.aboutHero" currentValue={content.media.sectionImages.aboutHero} />
          <VisualMediaSelector label="Vision - Stratégie" path="media.sectionImages.aboutStrategy" currentValue={content.media.sectionImages.aboutStrategy} />

          <h4 style={{marginTop:'20px', marginBottom:'16px', color:'#374151', borderBottom:'1px solid #e5e7eb', paddingBottom:'8px'}}>Images des Filiales</h4>
          <VisualMediaSelector label="Consulting" path="media.subsidiaryImages.consulting" currentValue={content.media.subsidiaryImages.consulting} />
          <VisualMediaSelector label="Digital" path="media.subsidiaryImages.digital" currentValue={content.media.subsidiaryImages.digital} />
          <VisualMediaSelector label="Academy" path="media.subsidiaryImages.academy" currentValue={content.media.subsidiaryImages.academy} />
          <VisualMediaSelector label="Capital" path="media.subsidiaryImages.capital" currentValue={content.media.subsidiaryImages.capital} />
          <VisualMediaSelector label="QVT" path="media.subsidiaryImages.qvt" currentValue={content.media.subsidiaryImages.qvt} />

          <h4 style={{marginTop:'20px', marginBottom:'16px', color:'#374151', borderBottom:'1px solid #e5e7eb', paddingBottom:'8px'}}>Vidéos des Filiales</h4>
          <VisualMediaSelector label="Consulting (Vidéo)" path="media.subsidiaryVideos.consulting" currentValue={content.media.subsidiaryVideos?.consulting || ''} />
          <VisualMediaSelector label="Digital (Vidéo)" path="media.subsidiaryVideos.digital" currentValue={content.media.subsidiaryVideos?.digital || ''} />
          <VisualMediaSelector label="Academy (Vidéo)" path="media.subsidiaryVideos.academy" currentValue={content.media.subsidiaryVideos?.academy || ''} />
          <VisualMediaSelector label="Capital (Vidéo)" path="media.subsidiaryVideos.capital" currentValue={content.media.subsidiaryVideos?.capital || ''} />
          <VisualMediaSelector label="QVT (Vidéo)" path="media.subsidiaryVideos.qvt" currentValue={content.media.subsidiaryVideos?.qvt || ''} />
        </div>
      </div>
    );
  };

  const renderDesign = () => {
    const handleColorChange = (key, value) => {
      handleChange(`theme.${key}`, value);
      const cssVar = key.replace(/[A-Z]/g, m => "-" + m.toLowerCase());
      document.documentElement.style.setProperty(`--${cssVar}`, value);
    };

    const colors = [
      { key: 'colorRed', label: 'Couleur Principale', varName: '--color-red' },
      { key: 'colorRedDark', label: 'Couleur Principale Hover', varName: '--color-red-dark' },
      { key: 'colorBlack', label: 'Noir Principal', varName: '--color-black' },
      { key: 'colorWhiteAlt', label: 'Fond Clair', varName: '--color-white-alt' },
      { key: 'colorText', label: 'Texte Principal', varName: '--color-text' },
      { key: 'colorTextMuted', label: 'Texte Secondaire', varName: '--color-text-muted' },
      { key: 'colorBorder', label: 'Bordures', varName: '--color-border' },
      { key: 'themeConsulting', label: 'Accent Consulting', varName: '--theme-consulting' },
      { key: 'themeDigital', label: 'Accent Digital', varName: '--theme-digital' },
      { key: 'themePatrimoine', label: 'Accent Capital', varName: '--theme-patrimoine' },
      { key: 'themeAcademy', label: 'Accent Academy', varName: '--theme-academy' },
      { key: 'themeQvt', label: 'Accent QVT', varName: '--theme-qvt' }
    ];

    const previewGradient = `linear-gradient(${content.theme.gradientAngle || '135deg'}, ${content.theme.gradientStart || '#111827'}, ${content.theme.gradientEnd || '#3b82f6'})`;

    return (
      <div className="admin-design">
        <div className="admin-header-actions">
          <h2><Palette className="admin-icon-heading" /> Design & Couleurs</h2>
          <div style={{display:'flex', gap:'10px'}}>
            <button className="admin-btn-secondary" onClick={handleResetContent}><RotateCcw size={16} /> Réinitialiser</button>
          </div>
        </div>

        <div className="admin-gradient-section">
          <h3>Éditeur de Dégradé Global</h3>
          <div className="gradient-editor-card">
            <div className="gradient-preview" style={{ background: previewGradient }}>
              <span>Aperçu du Dégradé</span>
            </div>
            <div className="gradient-controls">
              <div className="admin-form-group">
                <label>Couleur de départ</label>
                <div className="color-picker-controls">
                  <input type="color" value={content.theme.gradientStart || '#111827'} onChange={(e) => handleColorChange('gradientStart', e.target.value)} />
                  <input type="text" value={content.theme.gradientStart || '#111827'} onChange={(e) => handleColorChange('gradientStart', e.target.value)} />
                </div>
              </div>
              <div className="admin-form-group">
                <label>Couleur de fin</label>
                <div className="color-picker-controls">
                  <input type="color" value={content.theme.gradientEnd || '#3b82f6'} onChange={(e) => handleColorChange('gradientEnd', e.target.value)} />
                  <input type="text" value={content.theme.gradientEnd || '#3b82f6'} onChange={(e) => handleColorChange('gradientEnd', e.target.value)} />
                </div>
              </div>
              <div className="admin-form-group">
                <label>Angle / Direction</label>
                <select value={content.theme.gradientAngle || '135deg'} onChange={(e) => handleColorChange('gradientAngle', e.target.value)}>
                  <option value="0deg">Haut vers Bas</option>
                  <option value="90deg">Gauche vers Droite</option>
                  <option value="135deg">Diagonale (Haut-Gauche vers Bas-Droite)</option>
                  <option value="180deg">Bas vers Haut</option>
                  <option value="to right">To Right</option>
                  <option value="to bottom right">To Bottom Right</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <h3 style={{marginTop:'40px', marginBottom:'20px'}}>Palette de Couleurs</h3>
        <div className="admin-colors-grid">
          {colors.map(c => (
            <div key={c.key} className="color-picker-card">
              <label>{c.label}</label>
              <div className="color-picker-controls">
                <input 
                  type="color" 
                  value={content.theme[c.key]} 
                  onChange={(e) => handleColorChange(c.key, e.target.value)} 
                />
                <input 
                  type="text" 
                  value={content.theme[c.key]} 
                  onChange={(e) => handleColorChange(c.key, e.target.value)} 
                />
              </div>
              <div className="color-var-name">{c.varName}</div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderShop = () => {
    const handleAddProduct = () => {
      const newProduct = {
        id: 'new-product-' + Date.now(),
        name: "Nouveau Produit",
        category: "Équipement",
        priceRange: "0 € - 0 € HT",
        description: "Description courte",
        icon: "Package",
        color: "var(--color-black)",
        poleExpertise: "digital",
        image: ""
      };
      const newProducts = [...(content.products || []), newProduct];
      handleChange('products', newProducts);
    };

    const handleDeleteProduct = (idx) => {
      if(window.confirm('Supprimer ce produit ?')){
        const newProducts = [...content.products];
        newProducts.splice(idx, 1);
        handleChange('products', newProducts);
      }
    };

    const moveProduct = (idx, direction) => {
      const newProducts = [...content.products];
      if (direction === -1 && idx > 0) {
        [newProducts[idx - 1], newProducts[idx]] = [newProducts[idx], newProducts[idx - 1]];
      } else if (direction === 1 && idx < newProducts.length - 1) {
        [newProducts[idx + 1], newProducts[idx]] = [newProducts[idx], newProducts[idx + 1]];
      }
      handleChange('products', newProducts);
    };

    const iconsList = ["Smartphone", "Cpu", "Building2", "GraduationCap", "Shield", "Target", "Layers", "Package"];

    return (
      <div className="admin-shop">
        <div className="admin-header-actions">
          <h2><ShoppingBag className="admin-icon-heading" /> Boutique & Catalogue</h2>
        </div>

        <h3>Catalogue de Prestations (Demande de devis)</h3>
        <button className="admin-btn-secondary" onClick={handleAddProduct} style={{marginBottom:'20px'}}>
          <Plus size={16} /> Ajouter un produit
        </button>

        <div className="admin-products-list">
          {content.products && content.products.map((prod, idx) => (
            <div key={prod.id} className="admin-product-card">
              <div className="admin-product-actions">
                <button onClick={() => moveProduct(idx, -1)}><ChevronUp size={16}/></button>
                <button onClick={() => moveProduct(idx, 1)}><ChevronDown size={16}/></button>
                <button onClick={() => handleDeleteProduct(idx)} style={{color:'red', marginLeft:'10px'}}><Trash2 size={16}/></button>
              </div>
              <div className="admin-product-form">
                <div className="row">
                  <div className="admin-form-group">
                    <label>Nom</label>
                    <input type="text" value={prod.name} onChange={e => handleChange(`products.${idx}.name`, e.target.value)} />
                  </div>
                  <div className="admin-form-group">
                    <label>Catégorie</label>
                    <input type="text" value={prod.category} onChange={e => handleChange(`products.${idx}.category`, e.target.value)} />
                  </div>
                </div>
                <div className="row">
                  <div className="admin-form-group">
                    <label>Plage de Prix (Texte)</label>
                    <input type="text" value={prod.priceRange} onChange={e => handleChange(`products.${idx}.priceRange`, e.target.value)} />
                  </div>
                  <div className="admin-form-group">
                    <label>Pôle</label>
                    <select value={prod.poleExpertise} onChange={e => handleChange(`products.${idx}.poleExpertise`, e.target.value)}>
                      <option value="consulting">Consulting</option>
                      <option value="digital">Digital</option>
                      <option value="academy">Academy</option>
                      <option value="capital">Capital</option>
                      <option value="qvt">QVT</option>
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Icône (si pas d'image)</label>
                    <select value={prod.icon} onChange={e => handleChange(`products.${idx}.icon`, e.target.value)}>
                      {iconsList.map(i => <option key={i} value={i}>{i}</option>)}
                    </select>
                  </div>
                </div>
                
                <div className="admin-form-group" style={{marginTop:'10px'}}>
                  <VisualMediaSelector label="Image du Produit" path={`products.${idx}.image`} currentValue={prod.image} />
                </div>

                <div className="admin-form-group">
                  <label>Description</label>
                  <textarea value={prod.description} onChange={e => handleChange(`products.${idx}.description`, e.target.value)} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 style={{marginTop:'40px'}}>Calculateur (Prix par palier)</h3>
        <div className="admin-calc-grid">
          {content.calculator.poles.map((pole, idx) => (
            <div key={pole.id} className="admin-calc-card">
              <h4>{pole.name}</h4>
              <div className="admin-form-group">
                <label>Prix Standard (€)</label>
                <input type="number" value={pole.standard} onChange={e => handleChange(`calculator.poles.${idx}.standard`, parseInt(e.target.value)||0)} />
              </div>
              <div className="admin-form-group">
                <label>Prix Premium (€)</label>
                <input type="number" value={pole.premium} onChange={e => handleChange(`calculator.poles.${idx}.premium`, parseInt(e.target.value)||0)} />
              </div>
              <div className="admin-form-group">
                <label>Prix Prestige (€)</label>
                <input type="number" value={pole.prestige} onChange={e => handleChange(`calculator.poles.${idx}.prestige`, parseInt(e.target.value)||0)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderCRM = () => {
    const handleStatusChange = (idx, newStatus) => {
      const newContacts = [...contacts];
      newContacts[idx].status = newStatus;
      setContacts(newContacts);
      localStorage.setItem('nexus_rdv', JSON.stringify(newContacts));
    };

    const handleNotesChange = (idx, notes) => {
      const newContacts = [...contacts];
      newContacts[idx].notes = notes;
      setContacts(newContacts);
      localStorage.setItem('nexus_rdv', JSON.stringify(newContacts));
    };

    const handleDeleteContact = (idx) => {
      if(window.confirm("Supprimer ce contact ?")) {
        const newContacts = [...contacts];
        newContacts.splice(idx, 1);
        setContacts(newContacts);
        localStorage.setItem('nexus_rdv', JSON.stringify(newContacts));
      }
    };

    return (
      <div className="admin-crm">
        <div className="admin-header-actions">
          <h2><MessageSquare className="admin-icon-heading" /> CRM / Contacts</h2>
        </div>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Contact</th>
                <th>Sujet</th>
                <th>Message</th>
                <th>Statut</th>
                <th>Notes Internes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map((c, i) => (
                <tr key={i}>
                  <td>{new Date(c.date).toLocaleDateString()}</td>
                  <td>
                    <strong>{c.name}</strong><br/>
                    {c.company && <span>{c.company}<br/></span>}
                    <a href={`mailto:${c.email}`}>{c.email}</a><br/>
                    {c.phone && <span>{c.phone}</span>}
                  </td>
                  <td>{c.subject}</td>
                  <td><div className="admin-table-msg">{c.message}</div></td>
                  <td>
                    <select 
                      value={c.status || 'Nouveau'} 
                      onChange={e => handleStatusChange(i, e.target.value)}
                      style={{backgroundColor: contactStatusColors[c.status || 'Nouveau'], color:'white', border:'none', padding:'5px', borderRadius:'4px'}}
                    >
                      <option value="Nouveau">Nouveau</option>
                      <option value="En cours">En cours</option>
                      <option value="Traité">Traité</option>
                      <option value="Archivé">Archivé</option>
                    </select>
                  </td>
                  <td>
                    <textarea 
                      value={c.notes || ''} 
                      onChange={e => handleNotesChange(i, e.target.value)}
                      placeholder="Ajouter une note..."
                      className="admin-table-textarea"
                    />
                  </td>
                  <td>
                    <button className="admin-btn-icon" onClick={() => handleDeleteContact(i)}><Trash2 size={16} color="red"/></button>
                  </td>
                </tr>
              ))}
              {contacts.length === 0 && <tr><td colSpan="7" style={{textAlign:'center'}}>Aucun contact.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderOrders = () => {
    const handleStatusChange = (idx, newStatus) => {
      const newOrders = [...orders];
      newOrders[idx].status = newStatus;
      setOrders(newOrders);
      localStorage.setItem('nexus_checkout', JSON.stringify(newOrders));
    };

    const handleNotesChange = (idx, notes) => {
      const newOrders = [...orders];
      newOrders[idx].notes = notes;
      setOrders(newOrders);
      localStorage.setItem('nexus_checkout', JSON.stringify(newOrders));
    };

    return (
      <div className="admin-crm">
        <div className="admin-header-actions">
          <h2><Package className="admin-icon-heading" /> Demandes de Devis</h2>
        </div>
        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Client</th>
                <th>Prestations</th>
                <th>Budget Est.</th>
                <th>Statut</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={i}>
                  <td>{new Date(o.date).toLocaleDateString()}</td>
                  <td>
                    <strong>{o.name}</strong><br/>
                    {o.company}<br/>
                    {o.email}<br/>
                    {o.phone}
                  </td>
                  <td>
                    <div className="admin-table-msg">
                      {o.items?.map((item, idx) => (
                        <div key={idx}>- {item.name}</div>
                      ))}
                    </div>
                  </td>
                  <td><strong>{o.total?.toLocaleString()} €</strong></td>
                  <td>
                    <select 
                      value={o.status || 'Nouveau'} 
                      onChange={e => handleStatusChange(i, e.target.value)}
                      style={{backgroundColor: orderStatusColors[o.status || 'Nouveau'], color:'white', border:'none', padding:'5px', borderRadius:'4px'}}
                    >
                      <option value="Nouveau">Nouveau</option>
                      <option value="Devis envoyé">Devis envoyé</option>
                      <option value="RDV planifié">RDV planifié</option>
                      <option value="En négociation">En nég. </option>
                      <option value="Validé">Validé</option>
                      <option value="Archivé">Archivé</option>
                    </select>
                  </td>
                  <td>
                    <textarea 
                      value={o.notes || ''} 
                      onChange={e => handleNotesChange(i, e.target.value)}
                      placeholder="Notes..."
                      className="admin-table-textarea"
                    />
                  </td>
                </tr>
              ))}
              {orders.length === 0 && <tr><td colSpan="6" style={{textAlign:'center'}}>Aucune demande.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const exportCsv = (data, filename) => {
    if(!data || !data.length) return alert("Rien à exporter.");
    const keys = Object.keys(data[0]).filter(k => k !== 'items' && k !== 'cart');
    let csv = keys.join(',') + '\n';
    data.forEach(item => {
      csv += keys.map(k => `"${String(item[k] || '').replace(/"/g, '""')}"`).join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-wrapper">
        <div className="admin-login-box">
          <div className="admin-login-header">
            <Lock size={32} />
            <h2>NEXUS System OS</h2>
            <p>Accès Restreint</p>
          </div>
          <form onSubmit={handleLogin}>
            <input 
              type="password" 
              className="admin-login-input" 
              placeholder="Mot de passe" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit" className="admin-login-btn">Connexion</button>
          </form>
        </div>
      </div>
    );
  }

  if (!content) return <div>Chargement...</div>;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h3>NEXUS OS</h3>
          <p>Premium Admin Panel</p>
        </div>
        <nav className="admin-nav">
          <button className={`admin-nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <BarChart3 size={18} /> Dashboard
          </button>
          <button className={`admin-nav-item ${activeTab === 'content' ? 'active' : ''}`} onClick={() => setActiveTab('content')}>
            <FileText size={18} /> Contenu & Textes
          </button>
          <button className={`admin-nav-item ${activeTab === 'media' ? 'active' : ''}`} onClick={() => setActiveTab('media')}>
            <Image size={18} /> Médias
          </button>
          <button className={`admin-nav-item ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>
            <Palette size={18} /> Design & Couleurs
          </button>
          <button className={`admin-nav-item ${activeTab === 'shop' ? 'active' : ''}`} onClick={() => setActiveTab('shop')}>
            <ShoppingBag size={18} /> Boutique
          </button>
          <button className={`admin-nav-item ${activeTab === 'crm' ? 'active' : ''}`} onClick={() => setActiveTab('crm')}>
            <MessageSquare size={18} /> CRM Contacts
          </button>
          <button className={`admin-nav-item ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => setActiveTab('orders')}>
            <Package size={18} /> Devis
          </button>
        </nav>
        <div className="admin-sidebar-footer">
          <button className="admin-nav-item" onClick={() => navigate('/')}>
            <ArrowRight size={18} /> Retour au site
          </button>
        </div>
      </aside>

      <main className="admin-main">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'content' && renderContentCMS()}
        {activeTab === 'media' && renderMedia()}
        {activeTab === 'design' && renderDesign()}
        {activeTab === 'shop' && renderShop()}
        {activeTab === 'crm' && renderCRM()}
        {activeTab === 'orders' && renderOrders()}
      </main>

      {/* Floating Save Button */}
      <div className="admin-floating-save" onClick={handleSaveContent}>
        <Save size={24} />
        <span>Valider les modifications</span>
      </div>
    </div>
  );
};

export default Admin;
