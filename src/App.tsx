/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Services from './components/Services';
import Reviews from './components/Reviews';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  return (
    <div className="min-h-screen bg-arabian-black font-sans selection:bg-gold-500 selection:text-arabian-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Menu />
        <Services />
        <Reviews />
        <Gallery />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
