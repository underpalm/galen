import React, { useState } from 'react';
import { howGalenHelps } from '../data/mockData';

const HowGalenHelpsSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="how-galen-helps" className="py-20 md:py-32 bg-[#F5F9FB]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-pink-500 tracking-wider uppercase mb-4">
            HOW GALEN HELPS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
            Support for the moments that matter most
          </h2>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left - Tabs */}
          <div className="space-y-2">
            {howGalenHelps.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(index)}
                className={`w-full text-left p-5 rounded-xl transition-all duration-300 ${
                  activeTab === index 
                    ? 'bg-white shadow-lg' 
                    : 'bg-transparent hover:bg-white/50'
                }`}
              >
                <h3 className={`text-lg font-semibold mb-2 transition-colors ${
                  activeTab === index ? 'text-gray-900' : 'text-gray-500'
                }`}>
                  {item.title}
                </h3>
                {activeTab === index && (
                  <p className="text-gray-600 text-sm leading-relaxed animate-fadeIn">
                    {item.description}
                  </p>
                )}
                {activeTab === index && (
                  <div className="mt-4 flex gap-1">
                    <div className="h-1 w-12 bg-[#4A9EBF] rounded-full" />
                    <div className="h-1 w-8 bg-[#4A9EBF]/30 rounded-full" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Right - Image with overlays */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src={howGalenHelps[activeTab].image}
                alt={howGalenHelps[activeTab].title}
                className="w-full h-full object-cover transition-all duration-500"
              />
              {/* Chat bubbles overlay for first tab */}
              {activeTab === 0 && (
                <div className="absolute inset-0 flex flex-col items-end justify-center p-6 gap-3">
                  {/* Lab result card */}
                  <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg max-w-[220px]">
                    <p className="text-xs text-gray-500 mb-1">Albumin SerPI-mCnc</p>
                    <p className="text-4xl font-bold text-gray-900">5.8 <span className="text-lg font-normal text-gray-500">g/L</span></p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 bg-gray-200 rounded-full">
                        <div className="h-full w-1/2 bg-[#4A9EBF] rounded-full" />
                      </div>
                    </div>
                  </div>
                  {/* Question bubbles */}
                  <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl px-4 py-2 text-white text-sm">
                    What is this test?
                  </div>
                  <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl px-4 py-2 text-white text-sm">
                    How does this affect me?
                  </div>
                  <div className="bg-gray-800/90 backdrop-blur-sm rounded-xl px-4 py-2 text-white text-sm">
                    How do I get this back to normal?
                  </div>
                  {/* Input */}
                  <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 flex items-center gap-3 w-full max-w-[260px]">
                    <span className="text-gray-400 text-sm flex-1">start typing...</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowGalenHelpsSection;
