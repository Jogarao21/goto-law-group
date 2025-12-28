import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import PrivacyPolicy from './components/PrivacyPolicy';
import './styles/variables.css';
import './styles/global.css';
import './styles/responsive.css';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Contact />
      <PrivacyPolicy />
      {/* Add other components: WhyChooseUs, About, CallToAction, Footer */}
    </>
  );
}

export default App;
