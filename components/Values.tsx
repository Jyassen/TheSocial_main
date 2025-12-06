import React from 'react';
import { Section, FadeIn } from './UI';
import { SectionId } from '../types';
import { Quote } from 'lucide-react';

const values = [
  { title: "Intention", desc: "Every strategy begins with purpose." },
  { title: "Creativity", desc: "Elevated visuals, storytelling, and design." },
  { title: "Community", desc: "We build brands people gather around." },
];

export const Values: React.FC = () => {
  return (
    <div className="bg-white">
      <Section id={SectionId.VALUES}>
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Quote Section */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <FadeIn>
              <Quote className="text-[#C08552] w-12 h-12 mb-6" />
              <blockquote className="text-4xl md:text-5xl font-serif text-olive-900 leading-tight mb-8">
                "Every strategy begins with purpose."
              </blockquote>
              <p className="text-gray-500 mb-8">
                We believe in elevated visuals, storytelling, and design that captures the true essence of your brand.
              </p>
              <div className="h-1 w-20 bg-olive-200"></div>
            </FadeIn>
          </div>

          {/* Values Grid */}
          <div className="lg:col-span-7 grid md:grid-cols-2 gap-8">
             <div className="bg-[#F5F3EF] p-8 rounded-2xl md:translate-y-12">
                <FadeIn delay={100}>
                  <h3 className="text-xl font-serif text-olive-900 mb-3">Intention</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Every strategy begins with purpose. We align our efforts with your core business goals.</p>
                </FadeIn>
             </div>
             <div className="bg-[#F5F3EF] p-8 rounded-2xl">
                <FadeIn delay={200}>
                  <h3 className="text-xl font-serif text-olive-900 mb-3">Creativity</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">Elevated visuals, storytelling, and design. We help you stand out in a crowded digital landscape.</p>
                </FadeIn>
             </div>
             <div className="bg-[#F5F3EF] p-8 rounded-2xl md:translate-y-12">
                <FadeIn delay={300}>
                  <h3 className="text-xl font-serif text-olive-900 mb-3">Community</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">We build brands people gather around. Authentic connection drives real loyalty.</p>
                </FadeIn>
             </div>
             <div className="bg-olive-900 p-8 rounded-2xl text-white flex flex-col justify-center items-center text-center">
                <FadeIn delay={400}>
                  <h3 className="text-2xl font-serif mb-2">Ready to grow?</h3>
                  <p className="text-olive-200 text-sm mb-6">Let's build something great together.</p>
                  <button onClick={() => document.getElementById(SectionId.CONTACT)?.scrollIntoView({behavior: 'smooth'})} className="px-6 py-2 bg-white text-olive-900 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-olive-100 transition-colors">
                    Get Started
                  </button>
                </FadeIn>
             </div>
          </div>
        </div>
      </Section>
    </div>
  );
};