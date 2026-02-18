import React from 'react';
import { howItWorksFeatures } from '../data/mockData';

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#4A9EBF] tracking-wider uppercase mb-4">
            HOW GALEN WORKS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900">
            Your health, brought together
          </h2>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Connect Health Devices */}
          <div className="relative group rounded-2xl overflow-hidden h-[450px]">
            <img 
              src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=800&fit=crop"
              alt="Woman running with wearable"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs opacity-80">Connected to</span>
                <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium">OURA</span>
              </div>
              <span className="text-xs opacity-80 block mb-4">WATCH</span>
              <h3 className="text-xl font-semibold mb-2">Connect your health devices</h3>
              <p className="text-sm text-gray-200">
                Sync 20+ wearables and apps from sleep trackers to fitness devices, to keep all your daily health signals in one place.
              </p>
            </div>
          </div>

          {/* Card 2 - Medical Records */}
          <div className="relative group rounded-2xl overflow-hidden h-[450px] bg-gradient-to-b from-amber-50 to-white">
            <div className="absolute inset-0 p-6 flex flex-col">
              {/* Hospital Logos Grid */}
              <div className="flex-1 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4">
                  {/* Row 1 */}
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
                    <div className="w-10 h-10 bg-pink-100 rounded" />
                  </div>
                  <div className="w-16 h-16 bg-[#0072CE] rounded-full flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-10 h-10 text-white" fill="currentColor">
                      <circle cx="12" cy="6" r="2" />
                      <circle cx="7" cy="10" r="2" />
                      <circle cx="17" cy="10" r="2" />
                      <path d="M12 14 L12 20 M8 20 L16 20" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
                    <div className="w-8 h-8 text-purple-600">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2 L15 8 L12 14 L9 8 Z" />
                        <path d="M12 14 L18 8" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    </div>
                  </div>
                  {/* Row 2 */}
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
                    <div className="text-xs font-bold text-blue-600">MGH</div>
                  </div>
                  <div className="w-16 h-16 bg-[#0072CE] rounded-full flex items-center justify-center">
                    <div className="text-white text-xs font-bold">MGH<br/>1811</div>
                  </div>
                  <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center">
                    <div className="text-xs font-bold text-blue-800">MC</div>
                  </div>
                </div>
              </div>
              
              <div className="mt-auto">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Bring in medical records</h3>
                <p className="text-sm text-gray-600">
                  Securely connect to 80,000+ hospitals and labs and unify records, test results, medications, and past visits.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3 - Guidance */}
          <div className="relative group rounded-2xl overflow-hidden h-[450px]">
            <img 
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=800&fit=crop"
              alt="Woman enjoying fresh air"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-blue-900/30" />
            
            {/* Chat bubble overlay */}
            <div className="absolute top-1/3 right-4 left-4 space-y-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-3 text-sm text-gray-700 ml-auto max-w-[200px]">
                Lately, I've been feeling tired all the time
              </div>
              <div className="bg-[#4A9EBF]/90 backdrop-blur-sm rounded-2xl px-4 py-3 text-xs text-white/90">
                <p className="text-yellow-300 mb-1">ANALYSING BLOOD REPORT...</p>
                <p className="text-green-300">MATCHING FITNESS DATA...</p>
                <p className="mt-2 text-white">Your latest results show elevated glucose and it might be a good idea to get checked for diabetes.</p>
              </div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-xl font-semibold mb-2">Guidance built on your health history</h3>
              <p className="text-sm text-gray-200">
                Every recommendation is grounded in your data, your conditions, your patterns, your story.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
