import React from 'react';
import { Section, FadeIn } from './UI';
import { SectionId } from '../types';

export const Results: React.FC = () => {
  return (
    <Section id={SectionId.RESULTS} className="bg-[#F5F3EF]">
      <div className="text-center mb-20">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-serif text-olive-900 mb-4">We're proud of the results we achieve.</h2>
        </FadeIn>
      </div>

      <div className="grid md:grid-cols-3 gap-12 text-center">
        {/* Stat 1 */}
        <FadeIn delay={100}>
          <div className="p-8">
            <div className="text-6xl font-serif text-olive-200 mb-6">01</div>
            <p className="text-gray-600 leading-relaxed">
              Typically see a <strong className="text-olive-900">5,900+</strong> follower growth in one quarter for new clients.
            </p>
            <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">Social Media Growth</p>
          </div>
        </FadeIn>

        {/* Stat 2 */}
        <FadeIn delay={200}>
          <div className="p-8 border-l border-r border-olive-100">
            <div className="text-6xl font-serif text-olive-200 mb-6">02</div>
             <p className="text-gray-600 leading-relaxed">
              Generate <strong className="text-olive-900">400,000+</strong> influencer-driven views with under $1,500 spend.
            </p>
            <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">Influencer Campaigns</p>
          </div>
        </FadeIn>

        {/* Stat 3 */}
        <FadeIn delay={300}>
          <div className="p-8">
            <div className="text-6xl font-serif text-olive-200 mb-6">03</div>
             <p className="text-gray-600 leading-relaxed">
              Managed campaigns serving <strong className="text-olive-900">15,000+</strong> engaged subscribers.
            </p>
            <p className="text-xs text-gray-400 mt-4 uppercase tracking-wider">Email Marketing</p>
          </div>
        </FadeIn>
      </div>

      {/* Case Study Callout */}
      <div className="mt-20 text-center">
         <FadeIn delay={400}>
            <div className="inline-block bg-white p-8 rounded-3xl shadow-lg max-w-4xl w-full">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-left">
                  <h3 className="text-2xl font-serif text-olive-900 mb-2">Quarterly Client Growth</h3>
                  <p className="text-gray-500">From 7,500 to 13,400 followers in 3 months.</p>
                </div>
                <div className="flex items-center gap-2">
                   <div className="h-2 w-24 bg-olive-100 rounded-full overflow-hidden">
                      <div className="h-full bg-olive-600 w-[78%]"></div>
                   </div>
                   <span className="text-olive-600 font-bold">+78%</span>
                </div>
              </div>
            </div>
         </FadeIn>
      </div>
    </Section>
  );
};