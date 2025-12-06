import React from 'react';
import { Section, FadeIn } from './UI';
import { SectionId } from '../types';
import { PenTool, Mail, Megaphone, Users, Calendar, Briefcase, MousePointer2, Search, Palette, Monitor } from 'lucide-react';

const services = [
  {
    title: "Digital Marketing",
    icon: <Monitor strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "SEO",
    icon: <Search strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Pay Per Click",
    icon: <MousePointer2 strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Branding",
    icon: <Palette strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Social Media",
    icon: <Users strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Content Creation",
    icon: <PenTool strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Web Design",
    icon: <Monitor strokeWidth={1} className="w-8 h-8" />
  },
  {
    title: "Email Marketing",
    icon: <Mail strokeWidth={1} className="w-8 h-8" />
  }
];

export const Services: React.FC = () => {
  return (
    <div className="bg-[#F5F3EF]">
      {/* Brand Story / About - Split Layout */}
      <Section id={SectionId.ABOUT} className="py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <div className="relative">
               <div className="aspect-[4/5] rounded-sm overflow-hidden bg-gray-200">
                  <img 
                    src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632&auto=format&fit=crop" 
                    alt="Team collaboration" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  />
               </div>
               <div className="absolute -bottom-8 -right-8 bg-white p-8 max-w-xs shadow-xl hidden md:block">
                  <p className="font-serif text-xl italic text-olive-900">"Where Strategy Meets Story."</p>
               </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <span className="text-olive-600 font-bold tracking-widest uppercase text-xs mb-4 block">About TheSocial</span>
            <h2 className="text-4xl md:text-5xl font-serif text-olive-900 mb-8 leading-tight">
              A boutique digital marketing agency built on intention.
            </h2>
            <div className="space-y-6 text-lg text-gray-600 font-light leading-relaxed">
              <p>
                TheSocial is a boutique digital marketing agency built on intention, creativity, and measurable results.
                We help brands grow through strategic storytelling, content production, digital advertising, and partnerships.
              </p>
              <p>
                Rooted in NYC’s culture and energy, our work blends creativity and analytics to deliver clear, meaningful outcomes for founders and businesses.
              </p>
              
              <div className="pt-4 flex flex-wrap gap-3">
                 {["Hospitality", "CPG", "Wellness", "Professional Services"].map((tag) => (
                    <span key={tag} className="px-4 py-2 border border-olive-200 rounded-full text-sm text-olive-800 bg-olive-50">
                      {tag}
                    </span>
                 ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* Services Grid */}
      <Section id={SectionId.SERVICES} className="bg-[#FBFBF9]">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-serif text-olive-900 mb-4">Work with us for accelerated growth</h2>
            <p className="text-gray-500 text-lg">Learn more about our services</p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <FadeIn key={index} delay={index * 50}>
              <div className="group bg-white p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center text-center h-full aspect-square border border-transparent hover:border-olive-100 cursor-pointer">
                <div className="text-[#C08552] mb-6 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-lg font-medium text-gray-900 group-hover:text-olive-700 transition-colors">{service.title}</h3>
              </div>
            </FadeIn>
          ))}
        </div>
      </Section>
    </div>
  );
};