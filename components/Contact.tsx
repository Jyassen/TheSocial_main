import React, { useState } from 'react';
import { Section, FadeIn } from './UI';
import { SectionId } from '../types';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! We will be in touch shortly.');
    setFormData({ name: '', email: '', company: '' });
  };

  return (
    <div className="bg-[#EAE6DD]">
      <Section id={SectionId.CONTACT} className="py-24">
        <div className="text-center mb-16">
           <FadeIn>
             <h2 className="text-4xl md:text-5xl font-serif text-olive-900 mb-4">Interested in working with us?</h2>
             <p className="text-gray-600">Fill out the form below or email us directly at <a href="mailto:info@thesocial.online" className="text-olive-700 underline">info@thesocial.online</a></p>
           </FadeIn>
        </div>

        <div className="max-w-2xl mx-auto">
          <FadeIn delay={200}>
            <form onSubmit={handleSubmit} className="space-y-4">
               <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="First Name *" 
                    required
                    className="w-full px-6 py-4 bg-white border-none rounded-lg focus:ring-2 focus:ring-olive-300 outline-none"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Last Name" 
                    className="w-full px-6 py-4 bg-white border-none rounded-lg focus:ring-2 focus:ring-olive-300 outline-none"
                  />
               </div>
               <div className="grid md:grid-cols-2 gap-4">
                  <input 
                    type="email" 
                    placeholder="Email *" 
                    required
                    className="w-full px-6 py-4 bg-white border-none rounded-lg focus:ring-2 focus:ring-olive-300 outline-none"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="Company Website" 
                    className="w-full px-6 py-4 bg-white border-none rounded-lg focus:ring-2 focus:ring-olive-300 outline-none"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                  />
               </div>
               <div className="flex justify-center mt-8">
                  <button type="submit" className="px-12 py-4 bg-[#C08552] text-white font-bold tracking-widest uppercase rounded-full hover:bg-[#A36B3B] transition-colors shadow-lg">
                    Get In Touch
                  </button>
               </div>
            </form>
          </FadeIn>
        </div>
      </Section>

      <footer className="bg-white py-16 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-black">THE SOCIAL.</h2>
            <p className="text-xs uppercase tracking-widest text-gray-400 mt-2">We Run Your Digital Media</p>
          </div>
          
          <div className="flex gap-8 text-sm font-medium text-gray-600">
            <a href="#" className="hover:text-olive-700 transition-colors">Instagram</a>
            <a href="#" className="hover:text-olive-700 transition-colors">LinkedIn</a>
            <a href="mailto:info@thesocial.online" className="hover:text-olive-700 transition-colors">Email</a>
          </div>

          <div className="text-xs text-gray-400">
            © {new Date().getFullYear()} TheSocial.
          </div>
        </div>
      </footer>
    </div>
  );
};