import React from 'react';
import { ArrowRight, ExternalLink, Shield, Lock, GitMerge } from 'lucide-react';
import { privacyFeatures } from '../data/mockData';

const PrivacyIcon = ({ type }) => {
  if (type === 'hipaa') {
    return (
      <div className="w-8 h-8 flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-6 h-6 text-pink-500" fill="currentColor">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
        </svg>
      </div>
    );
  }
  if (type === 'private') {
    return (
      <div className="w-8 h-8 flex items-center justify-center">
        <GitMerge className="w-6 h-6 text-amber-500" />
      </div>
    );
  }
  return (
    <div className="w-8 h-8 flex items-center justify-center">
      <Lock className="w-6 h-6 text-blue-500" />
    </div>
  );
};

const PrivacySection = () => {
  return (
    <section id="privacy-at-galen" className="py-20 md:py-32 bg-white">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        {/* Main Privacy Card */}
        <div className="bg-gradient-to-br from-rose-50 to-white rounded-3xl p-8 md:p-12 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-6">
                Privacy at Galen
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Your health is deeply personal, and we protect it with the highest level of care. Everything you share with Galen is secured, encrypted, and used only to support your wellbeing.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center gap-2 text-gray-900 font-medium hover:text-[#4A9EBF] transition-colors group"
              >
                View Certificates
                <ExternalLink size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </div>
            <div className="relative">
              <img 
                src="https://cdn.prod.website-files.com/6920f51d0fb9a70fdc4c2fa3/69235edfa49bacc9bb3959e7_34455790b6589108f2dc4022fc991a07.jpg"
                alt="Parent and child"
                className="rounded-2xl w-full h-auto object-cover shadow-lg"
              />
            </div>
          </div>
        </div>

        {/* Privacy Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {privacyFeatures.map((feature, index) => (
            <div 
              key={feature.id}
              className={`p-6 rounded-2xl ${
                index === 0 ? 'bg-rose-50' : index === 1 ? 'bg-amber-50' : 'bg-blue-50'
              }`}
            >
              <div className="mb-4">
                <PrivacyIcon type={feature.icon} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <a
            href="https://app.galenai.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#4A9EBF] hover:bg-[#3d8ba8] text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#4A9EBF]/25 group"
          >
            Talk to Galen
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PrivacySection;
