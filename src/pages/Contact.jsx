import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './PageDefaults.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    societe: '',
    ca: '',
    email: '',
    telephone: '',
    sujet: 'Audit Stratégique (Direction)',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save to localStorage for Admin Back-office
    const rdvs = JSON.parse(localStorage.getItem('nexus_rdv') || '[]');
    rdvs.push({
      ...formData,
      date: new Date().toISOString()
    });
    localStorage.setItem('nexus_rdv', JSON.stringify(rdvs));

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nom: '', societe: '', ca: '', email: '', telephone: '', sujet: 'Audit Stratégique (Direction)', message: ''
      });
    }, 5000);
  };

  return (
    <div className="page-container">
      
      <section className="page-banner">
         <div className="container text-center">
            <span className="accent-title" style={{ color: 'rgba(255,255,255,0.7)' }}>Le Premier Pas</span>
            <h1 className="page-title mx-auto"><strong style={{color:'#fff'}}>NEXUS</strong> Executive Contact</h1>
            <p className="text-lead mx-auto">
              Une démarche réservée aux dirigeants qui souhaitent opérer une mutation profonde de leur structure.
            </p>
         </div>
      </section>

      <section className="section bg-white">
        <div className="container" style={{ maxWidth: '1000px' }}>
          
          <div className="grid-2 align-center">
            
            {/* Info */}
            <div style={{ padding: '2rem', background: 'var(--color-bg)', borderRadius: '8px' }}>
              <h2 className="heading-m mb-4">Bureau des Architectes</h2>
              <p style={{ color: 'var(--color-text-muted)', marginBottom: '2rem', lineHeight: '1.8' }}>
                L'admission au programme <strong>NEXUS Premium Solutions</strong> se fait sur sélection. Nous n'acceptons que les entreprises prêtes à repenser leur modèle au prisme de l'Intelligence Hybride.
              </p>
              
              <ul className="list-expert" style={{ gap: '1.5rem', display: 'flex', flexDirection: 'column' }}>
                <li style={{ alignItems: 'flex-start' }}>
                  <MapPin size={24} color="var(--color-red)" style={{ marginTop: '0.2rem' }} />
                  <div>
                    <strong>Siège Opérationnel</strong><br/>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>Bureaux : Paris / Londres / Dubaï</span>
                  </div>
                </li>
                <li style={{ alignItems: 'flex-start' }}>
                  <Mail size={24} color="var(--color-red)" style={{ marginTop: '0.2rem' }} />
                  <div>
                    <strong>Direction Générale</strong><br/>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>direction@nexus-solutions.com</span>
                  </div>
                </li>
                <li style={{ alignItems: 'flex-start' }}>
                  <Phone size={24} color="var(--color-red)" style={{ marginTop: '0.2rem' }} />
                  <div>
                    <strong>Hotline Premium</strong><br/>
                    <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>+33 (0)1 00 00 00 00</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Form */}
            <div>
              {isSubmitted ? (
                <div style={{ textAlign: 'center', padding: '4rem 2rem', background: '#e6f4ea', borderRadius: '8px', border: '1px solid #137333' }}>
                  <CheckCircle size={60} style={{ color: '#137333', margin: '0 auto 1.5rem' }} />
                  <h3 style={{ color: '#137333', marginBottom: '1rem' }}>Demande Transmise</h3>
                  <p style={{ color: '#137333' }}>Notre pôle stratégique analysera votre dossier et vous contactera sous 24h ouvrées.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Nom du Dirigeant *</label>
                      <input type="text" name="nom" required value={formData.nom} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Société *</label>
                      <input type="text" name="societe" required value={formData.societe} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Email Pro *</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Téléphone *</label>
                      <input type="tel" name="telephone" required value={formData.telephone} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px' }} />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Sujet / Pôle *</label>
                      <select name="sujet" required value={formData.sujet} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'white' }}>
                        <option value="Audit Stratégique (Direction)">Audit Stratégique (Direction)</option>
                        <option value="Projet Digital & Web">Projet Digital & Web (Digital)</option>
                        <option value="Création Plateforme LMS">Création Plateforme LMS (Academy)</option>
                        <option value="Ingénierie Financière">Ingénierie Financière (Patrimoine)</option>
                        <option value="Acquisition Borne MP44">Acquisition Borne MP44</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>CA Approximatif</label>
                      <select name="ca" value={formData.ca} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px', background: 'white' }}>
                        <option value="Création">En création</option>
                        <option value="< 500k">&lt; 500k €</option>
                        <option value="500k - 2M">500k - 2M €</option>
                        <option value="> 2M">&gt; 2M €</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 'bold' }}>Contexte de la demande *</label>
                    <textarea name="message" required rows="4" value={formData.message} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', border: '1px solid var(--color-border)', borderRadius: '4px', resize: 'vertical' }}></textarea>
                  </div>

                  <button type="submit" className="btn" style={{ justifyContent: 'center' }}>
                    Soumettre le Dossier <Send size={18} />
                  </button>

                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textAlign: 'center' }}>
                    Vos données sont strictement confidentielles.
                  </p>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
