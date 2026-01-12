
import React from 'react';
import { WASTE_TYPES, IMPACT_FACTS } from '../constants';

const WasteGuide: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700 space-y-12">
      <section>
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-outfit text-emerald-900 mb-2">Recycling 101</h2>
          <p className="text-emerald-600 max-w-lg mx-auto">Different types of packaging require different care. Here is how to handle the most common items.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WASTE_TYPES.map((waste) => (
            <div key={waste.id} className="bg-white rounded-3xl p-6 shadow-lg border border-emerald-50 flex gap-5 hover:shadow-xl transition-all">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-3xl shrink-0">
                {waste.icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-emerald-900 mb-1">{waste.label}</h3>
                <p className="text-emerald-700 text-sm leading-relaxed">{waste.instructions}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Warning */}
      <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 flex items-start gap-4">
        <span className="text-3xl">⚠️</span>
        <div>
          <h4 className="text-amber-900 font-bold text-lg mb-1">Safety First</h4>
          <p className="text-amber-800 text-sm">
            Never put vape pens or batteries in your regular blue recycling bin. They are a major fire hazard for recycling facilities. Always use a dedicated e-waste or hazardous waste drop-off.
          </p>
        </div>
      </div>

      {/* 1000 Year Impact Section */}
      <section className="relative overflow-hidden bg-emerald-900 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
          </svg>
        </div>

        <div className="relative z-10">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-widest mb-4">
              The Millennium Vision
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-4">Our 1,000 Year Impact</h2>
            <p className="text-emerald-100/80 max-w-2xl text-lg">
              The choices we make today echo through centuries. By diverting cannabis industry waste, we aren't just cleaning up a mess—we're curating a healthier Earth for the next 40 generations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_FACTS.map((fact, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors">
                <div className="text-3xl mb-4">{fact.icon}</div>
                <h4 className="font-bold text-lg mb-2 text-emerald-300">{fact.title}</h4>
                <p className="text-sm text-emerald-50/70 leading-relaxed">{fact.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 bg-emerald-800/50 rounded-2xl border border-emerald-700/50 text-center">
            <p className="italic text-emerald-200/90 text-sm">
              "We do not inherit the Earth from our ancestors; we borrow it from our children."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WasteGuide;
