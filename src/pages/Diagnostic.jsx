import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, RotateCcw, Check, Calendar, FileText } from 'lucide-react';
import './Diagnostic.css';
import './PageDefaults.css';

const QUESTIONS = [
  {
    id: 'sector',
    title: 'Dans quel secteur évolue votre entreprise ?',
    type: 'single',
    options: [
      { id: 'commerce', label: 'Commerce / Retail', value: 'commerce' },
      { id: 'services', label: 'Services / Conseil', value: 'services' },
      { id: 'industrie', label: 'Industrie', value: 'industrie' },
      { id: 'tech', label: 'Tech / Digital', value: 'tech' },
      { id: 'sante', label: 'Santé / Éducation', value: 'sante' },
      { id: 'autre', label: 'Autre', value: 'autre' }
    ]
  },
  {
    id: 'size',
    title: 'Quelle est la taille de votre structure ?',
    type: 'single',
    options: [
      { id: 'tpe_indep', label: 'Auto-entrepreneur / Indépendant', value: 'tpe_indep' },
      { id: 'tpe', label: 'TPE (1 à 10 collaborateurs)', value: 'tpe' },
      { id: 'pme', label: 'PME (11 à 250 collaborateurs)', value: 'pme' },
      { id: 'eti', label: 'ETI / Grande Entreprise (+250)', value: 'eti' }
    ]
  },
  {
    id: 'objective',
    title: 'Quel est votre objectif prioritaire ?',
    type: 'single',
    options: [
      { id: 'digitaliser', label: 'Digitaliser mes processus', value: 'digitaliser' },
      { id: 'rentabilite', label: 'Optimiser ma rentabilité', value: 'rentabilite' },
      { id: 'croissance', label: 'Structurer une forte croissance', value: 'croissance' },
      { id: 'formation', label: 'Former et fidéliser mes équipes', value: 'formation' },
      { id: 'qvt', label: 'Améliorer le bien-être au travail', value: 'qvt' },
      { id: 'projet', label: 'Lancer un nouveau projet', value: 'projet' }
    ]
  },
  {
    id: 'digital_presence',
    title: 'Où en êtes-vous dans votre transformation numérique ?',
    type: 'single',
    options: [
      { id: 'aucune', label: 'Aucune présence digitale / Tout est manuel', value: 'aucune' },
      { id: 'basique', label: 'Présence basique (Site vitrine simple)', value: 'basique' },
      { id: 'reseaux', label: 'Site web actif + Réseaux sociaux', value: 'reseaux' },
      { id: 'ecosysteme', label: 'Écosystème complet (ERP, CRM, E-commerce)', value: 'ecosysteme' }
    ]
  },
  {
    id: 'obstacles',
    title: 'Quels sont vos principaux obstacles aujourd\'hui ? (Plusieurs choix possibles)',
    type: 'multi',
    options: [
      { id: 'manuelles', label: 'Trop de tâches manuelles chronophages', value: 'manuelles' },
      { id: 'outils', label: 'Outils dispersés et non connectés', value: 'outils' },
      { id: 'visibilite', label: 'Manque de visibilité financière', value: 'visibilite' },
      { id: 'turnover', label: 'Turnover et désengagement', value: 'turnover' },
      { id: 'recrutement', label: 'Difficulté à recruter et former', value: 'recrutement' },
      { id: 'plafond', label: 'Croissance bloquée (Plafond de verre)', value: 'plafond' }
    ]
  },
  {
    id: 'budget',
    title: 'Quel budget envisagez-vous pour ce projet ?',
    type: 'single',
    options: [
      { id: 'under5', label: 'Moins de 5 000 €', value: 'under5' },
      { id: '5to15', label: 'Entre 5 000 € et 15 000 €', value: '5to15' },
      { id: '15to50', label: 'Entre 15 000 € et 50 000 €', value: '15to50' },
      { id: 'over50', label: 'Plus de 50 000 €', value: 'over50' },
      { id: 'tbd', label: 'À définir suite à l\'audit', value: 'tbd' }
    ]
  },
  {
    id: 'timeline',
    title: 'Quelle est votre échéance de réalisation ?',
    type: 'single',
    options: [
      { id: 'urgent', label: 'Urgent (Moins d\'1 mois)', value: 'urgent' },
      { id: 'court', label: 'Court terme (1 à 3 mois)', value: 'court' },
      { id: 'moyen', label: 'Moyen terme (3 à 6 mois)', value: 'moyen' },
      { id: 'long', label: 'Long terme (Plus de 6 mois)', value: 'long' }
    ]
  },
  {
    id: 'preference',
    title: 'Comment préférez-vous avancer ?',
    type: 'single',
    options: [
      { id: 'achat', label: 'Acheter directement une solution clé en main', value: 'achat' },
      { id: 'sur_mesure', label: 'Concevoir une solution 100% sur mesure', value: 'sur_mesure' },
      { id: 'conseil', label: 'Être accompagné par des experts (Conseil)', value: 'conseil' },
      { id: 'complexe', label: 'C\'est un projet complexe nécessitant un audit', value: 'complexe' }
    ]
  }
];

export default function Diagnostic() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState(null);

  const handleSelect = (questionId, value, isMulti) => {
    if (isMulti) {
      const currentSelection = answers[questionId] || [];
      const newSelection = currentSelection.includes(value)
        ? currentSelection.filter(v => v !== value)
        : [...currentSelection, value];
      setAnswers({ ...answers, [questionId]: newSelection });
    } else {
      setAnswers({ ...answers, [questionId]: value });
      setTimeout(() => {
        handleNext();
      }, 400);
    }
  };

  const handleNext = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const calculateResults = () => {
    const scores = {
      packs: {
        'scale-up': 0,
        'transformation': 0,
        'performance': 0,
        'retail': 0
      },
      subsidiaries: {
        digital: 0,
        consulting: 0,
        academy: 0,
        qvt: 0,
        capital: 0
      }
    };

    // LOGIC
    if (answers.sector === 'commerce') scores.packs['retail'] += 40;
    
    if (answers.objective === 'digitaliser' && answers.digital_presence === 'aucune') {
      scores.packs['transformation'] += 50;
      scores.subsidiaries.digital += 30;
    }

    if (answers.objective === 'croissance' && (answers.size === 'pme' || answers.size === 'eti')) {
      scores.packs['scale-up'] += 50;
      scores.subsidiaries.consulting += 20;
      scores.subsidiaries.capital += 20;
    }

    if (answers.objective === 'rentabilite') {
      scores.packs['performance'] += 40;
      scores.subsidiaries.consulting += 30;
    }
    
    if (answers.objective === 'qvt') scores.subsidiaries.qvt += 50;
    if (answers.objective === 'formation') scores.subsidiaries.academy += 50;

    const obstacles = answers.obstacles || [];
    if (obstacles.length >= 3) {
      scores.packs['scale-up'] += 20;
    }
    if (obstacles.includes('manuelles')) scores.subsidiaries.digital += 20;
    if (obstacles.includes('visibilite')) scores.subsidiaries.consulting += 20;
    if (obstacles.includes('turnover')) {
      scores.subsidiaries.qvt += 20;
      scores.subsidiaries.academy += 10;
    }
    if (obstacles.includes('recrutement')) scores.subsidiaries.academy += 20;
    if (obstacles.includes('plafond')) {
      scores.packs['scale-up'] += 20;
      scores.subsidiaries.consulting += 20;
    }

    // Determine top pack
    const topPack = Object.keys(scores.packs).reduce((a, b) => scores.packs[a] > scores.packs[b] ? a : b);
    
    // Determine top 2 subsidiaries
    const sortedSubsidiaries = Object.entries(scores.subsidiaries)
      .sort(([,a], [,b]) => b - a)
      .filter(([,score]) => score > 0)
      .slice(0, 2)
      .map(([sub]) => sub);

    setResults({
      topPack,
      topSubsidiaries: sortedSubsidiaries,
      scores
    });
    setIsFinished(true);
  };

  const resetDiagnostic = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
    setResults(null);
  };

  // Pack data for results display
  const packData = {
    'scale-up': { name: 'Scale-Up Intégral', color: '#c5a059', reason: 'Votre priorité est la structuration et la croissance de votre PME/ETI.' },
    'transformation': { name: 'Transformation Souveraine', color: '#4a0e4e', reason: 'Vous amorcez votre transition numérique et avez besoin d\'un accompagnement complet.' },
    'performance': { name: 'Performance & Résilience', color: '#1b4d3e', reason: 'L\'optimisation de la rentabilité et la restructuration sont vos enjeux actuels.' },
    'retail': { name: 'Retail & Phygital', color: '#7c0000', reason: 'En tant qu\'acteur du commerce/retail, vous devez unifier l\'expérience physique et digitale.' }
  };

  const subData = {
    digital: { name: 'NEXUS Premium Digital', color: '#0b132b' },
    consulting: { name: 'NEXUS Premium Consulting', color: '#333333' },
    academy: { name: 'NEXUS Premium Academy', color: '#4a0e4e' },
    qvt: { name: 'NEXUS Premium QVT', color: '#1b4d3e' },
    capital: { name: 'NEXUS Premium Capital', color: '#c5a059' }
  };

  const currentQ = QUESTIONS[currentStep];

  return (
    <div className="page-container diagnostic-page">
      {!isFinished ? (
        <div className="diag-wrapper">
          <div className="diag-header">
            <div className="container">
              <span className="accent-title">Moteur IHA</span>
              <h2>Diagnostic Stratégique</h2>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${((currentStep) / QUESTIONS.length) * 100}%` }}
                />
              </div>
              <div className="step-counter">Question {currentStep + 1} sur {QUESTIONS.length}</div>
            </div>
          </div>

          <div className="diag-body container">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="question-container"
              >
                <h3 className="question-title">{currentQ.title}</h3>
                
                <div className={`options-grid ${currentQ.options.length > 4 ? 'grid-3' : 'grid-2'}`}>
                  {currentQ.options.map((opt) => {
                    const isSelected = currentQ.type === 'multi' 
                      ? (answers[currentQ.id] || []).includes(opt.value)
                      : answers[currentQ.id] === opt.value;
                    
                    return (
                      <button
                        key={opt.id}
                        className={`option-card ${isSelected ? 'selected' : ''}`}
                        onClick={() => handleSelect(currentQ.id, opt.value, currentQ.type === 'multi')}
                      >
                        <div className="option-content">
                          <span className="option-label">{opt.label}</span>
                          {isSelected && <Check size={20} className="option-check" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {currentQ.type === 'multi' && (
                  <div className="multi-action">
                    <button 
                      className="btn" 
                      onClick={handleNext}
                      disabled={!(answers[currentQ.id] && answers[currentQ.id].length > 0)}
                    >
                      Valider et continuer <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="diag-footer container">
            <button 
              className={`nav-btn prev-btn ${currentStep === 0 ? 'hidden' : ''}`} 
              onClick={handlePrev}
            >
              <ArrowLeft size={18} /> Précédent
            </button>
          </div>
        </div>
      ) : (
        <div className="results-wrapper">
          <div className="results-header">
            <div className="container text-center">
              <span className="accent-title">Rapport IHA Généré</span>
              <h2 className="heading-l text-white mb-3">Recommandations NEXUS</h2>
              <p className="text-lead text-white mx-auto" style={{ maxWidth: '600px' }}>
                Basé sur vos réponses, notre moteur d'Intelligence Hybride Arborythmique a identifié l'écosystème de solutions le plus adapté à vos défis.
              </p>
            </div>
          </div>

          <div className="container results-content">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="result-main-card"
            >
              <div className="result-badge">Pack Recommandé</div>
              <h3 className="result-pack-name" style={{ color: packData[results.topPack].color }}>
                {packData[results.topPack].name}
              </h3>
              <p className="result-pack-reason">{packData[results.topPack].reason}</p>
              
              <div className="result-actions">
                <Link to="/packs-metiers" className="btn" style={{ backgroundColor: packData[results.topPack].color }}>
                  Découvrir le Pack <ArrowRight size={18} />
                </Link>
                <Link to="/contact" className="btn-outline">
                  <Calendar size={18} /> Prendre Rendez-vous
                </Link>
              </div>
            </motion.div>

            {results.topSubsidiaries.length > 0 && (
              <div className="subsidiaries-recs">
                <h4 className="text-center mb-4">Filiales d'Expertise Prioritaires</h4>
                <div className="grid-2">
                  {results.topSubsidiaries.map((subId, idx) => (
                    <motion.div 
                      key={subId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + (idx * 0.1) }}
                      className="sub-rec-card"
                      style={{ borderTopColor: subData[subId].color }}
                    >
                      <h5>{subData[subId].name}</h5>
                      <Link to={`/expertises/${subId === 'capital' ? 'finance' : subId === 'consulting' ? 'conseil' : subId}`} className="sub-link-rec" style={{ color: subData[subId].color }}>
                        Explorer l'expertise <ArrowRight size={14} />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            <div className="text-center mt-5">
              <button onClick={resetDiagnostic} className="reset-btn">
                <RotateCcw size={16} /> Recommencer le diagnostic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
