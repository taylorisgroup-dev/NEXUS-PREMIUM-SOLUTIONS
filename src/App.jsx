import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';

// Pages
import Portal from './pages/Portal';
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import About from './pages/About';
import Adn from './pages/Adn';
import Cases from './pages/Cases';
import Contact from './pages/Contact';
import Consulting from './pages/Consulting';
import Digital from './pages/Digital';
import Academy from './pages/Academy';
import Patrimoine from './pages/Patrimoine';
import Boutique from './pages/Boutique';
import Admin from './pages/Admin';
import Mission from './pages/Mission';
import Synergie from './pages/Synergie';
import Pourquoi from './pages/Pourquoi';
import Qvt from './pages/Qvt';
import PacksMetiers from './pages/PacksMetiers';
import Diagnostic from './pages/Diagnostic';

function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/home" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/hub" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/portal" element={<PageTransition><Portal /></PageTransition>} />
            <Route path="/adn" element={<PageTransition><Adn /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/cases" element={<PageTransition><Cases /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/packs" element={<PageTransition><PacksMetiers /></PageTransition>} />
            <Route path="/diagnostic" element={<PageTransition><Diagnostic /></PageTransition>} />
            
            {/* Expertises Deep Pages */}
            <Route path="/expertises/conseil" element={<PageTransition><Consulting /></PageTransition>} />
            <Route path="/expertises/digital" element={<PageTransition><Digital /></PageTransition>} />
            <Route path="/expertises/academy" element={<PageTransition><Academy /></PageTransition>} />
            <Route path="/expertises/finance" element={<PageTransition><Patrimoine /></PageTransition>} />
            <Route path="/expertises/qvt" element={<PageTransition><Qvt /></PageTransition>} />
            
            {/* Support Pages */}
            <Route path="/mission" element={<PageTransition><Mission /></PageTransition>} />
            <Route path="/synergie" element={<PageTransition><Synergie /></PageTransition>} />
            <Route path="/pourquoi" element={<PageTransition><Pourquoi /></PageTransition>} />
            <Route path="/boutique" element={<PageTransition><Boutique /></PageTransition>} />
            <Route path="/admin" element={<PageTransition><Admin /></PageTransition>} />
            
            {/* Fallback/Legacy Route */}
            <Route path="/solutions/:category?" element={<PageTransition><Solutions /></PageTransition>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default App;
