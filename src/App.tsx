import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Statistics from './components/Statistics';
import CommonTests from './components/CommonTests';
import HealthRisks from './components/HealthRisks';
import PreventionTips from './components/PreventionTips';
import InfographicsGallery from './components/InfographicsGallery';
import NewsUpdates from './components/NewsUpdates';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Statistics />
      <CommonTests />
      <HealthRisks />
      <PreventionTips />
      <InfographicsGallery />
      <NewsUpdates />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;