import Header from './components/Header';
import Hero from './components/Hero';
import Performance from './components/Performance';
import ExteriorFeatures from './components/ExteriorFeatures';
import Technology from './components/Technology';
import Interior from './components/Interior';
import Safety from './components/Safety';
import Trims from './components/Trims';
import Gallery from './components/Gallery';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Performance />
      <ExteriorFeatures />
      <Technology />
      <Interior />
      <Safety />
      <Trims />
      <Gallery />
      <FinalCTA />
      <Footer />
    </div>
  );
}
