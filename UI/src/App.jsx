
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './responsive.css';

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
