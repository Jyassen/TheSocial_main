import React from 'react';
import { FadeIn, Button } from './UI';
import { SectionId } from '../types';

export const Hero: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id={SectionId.HERO} className="relative min-h-[90vh] flex flex-col justify-center items-center pt-32 pb-20 overflow-hidden bg-[#F5F3EF]">
      <div className="max-w-5xl mx-auto px-6 text-center z-10">
        
        <FadeIn>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-olive-900 mb-8 leading-[1.1] tracking-tight">
            Boutique Marketing <br className="hidden md:block"/>
            <span className="italic font-light text-olive-600/90">With Real Results.</span>
          </h1>
        </FadeIn>

        <FadeIn delay={150}>
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed font-light">
            A modern digital & experiential agency helping brands grow through content, strategy, and partnerships.
            <br className="hidden md:block" /> Rooted in NYC.
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button 
              onClick={() => scrollTo(SectionId.CONTACT)}
              className="bg-[#C08552] hover:bg-[#A36B3B] text-white border-none shadow-lg px-10 py-4 text-sm tracking-widest uppercase font-bold"
            >
              Work With Us
            </Button>
            <Button 
              variant="outline" 
              onClick={() => scrollTo(SectionId.SERVICES)}
              className="border-olive-900 text-olive-900 hover:bg-olive-900 hover:text-white px-10 py-4 text-sm tracking-widest uppercase font-bold"
            >
              View Services
            </Button>
          </div>
        </FadeIn>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 -left-20 w-64 h-64 bg-olive-200/30 rounded-full blur-3xl -z-1"></div>
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-bronze-500/10 rounded-full blur-3xl -z-1"></div>
    </section>
  );
};