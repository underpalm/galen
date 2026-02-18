import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-8">
          A simpler, kinder way to take care of yourself
        </h2>
        <a
          href="https://app.galenai.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#4A9EBF] hover:bg-[#3d8ba8] text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#4A9EBF]/25 group"
        >
          Start with Galen
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
};

export default CTASection;
