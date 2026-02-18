import React from 'react';
import { ArrowRight } from 'lucide-react';
import { partners } from '../data/mockData';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(255, 182, 193, 0.25) 0%, rgba(255, 255, 255, 0) 50%)'
        }}
      />
      
      {/* Subtle background image overlay */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: 'url(https://cdn.prod.website-files.com/6920f51d0fb9a70fdc4c2fa3/69236a8d17b125834ba82f9f_59e0fb52b5f713645ba8d89c0f2b4728_bg-lp.avif)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Subtitle */}
        <p className="text-sm md:text-base font-medium text-pink-500 tracking-wide mb-4">
          Your Personal Health Companion
        </p>
        
        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 leading-tight mb-8">
          Galen listens, supports, and knows you deeply
        </h1>
        
        {/* CTA Button */}
        <a
          href="https://app.galenai.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#4A9EBF] hover:bg-[#3d8ba8] text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#4A9EBF]/25 group"
        >
          Talk to Galen
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </a>
        
        {/* Partners Section */}
        <div className="mt-16 md:mt-20">
          <p className="text-sm text-gray-400 mb-6">Built with experts from</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {partners.map(partner => (
              <img 
                key={partner.id}
                src={partner.logo}
                alt={partner.name}
                className="h-6 md:h-8 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
