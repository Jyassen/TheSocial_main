import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Results } from './components/Results';
import { Values } from './components/Values';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-olive-200 selection:text-olive-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Results />
        <Values />
        <Contact />
      </main>
    </div>
  );
}

export default App;