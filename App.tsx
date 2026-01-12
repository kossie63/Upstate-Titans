
import React, { useState } from 'react';
import Header from './components/Header';
import LocationFinder from './components/LocationFinder';
import WasteGuide from './components/WasteGuide';
import ChatAssistant from './components/ChatAssistant';
import { AppTab } from './types';

const SocialIcon = ({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-10 h-10 flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
  >
    {icon}
  </a>
);

function App() {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.FINDER);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 pb-12">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-4xl mx-auto px-6">
        {activeTab === AppTab.FINDER && <LocationFinder />}
        {activeTab === AppTab.GUIDE && <WasteGuide />}
        {activeTab === AppTab.ASSISTANT && <ChatAssistant />}

        {/* Enhanced Footer with Social Links */}
        <footer className="mt-20 pt-12 border-t border-emerald-100 flex flex-col items-center gap-8 text-center">
          <div className="space-y-4">
            <h4 className="text-emerald-900 font-bold font-outfit text-lg">Join the Green Movement</h4>
            <div className="flex gap-4 justify-center">
              <SocialIcon
                href="https://instagram.com/upstatetitans"
                label="Instagram"
                icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>}
              />
              <SocialIcon
                href="https://facebook.com/upstatetitans"
                label="Facebook"
                icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.324v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>}
              />
              <SocialIcon
                href="https://twitter.com/upstatetitans"
                label="X (Twitter)"
                icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>}
              />
              <SocialIcon
                href="https://linkedin.com/company/upstatetitans"
                label="LinkedIn"
                icon={<svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>}
              />
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="flex gap-4">
              <span className="text-emerald-300 text-2xl">🌿</span>
              <span className="text-emerald-300 text-2xl">♻️</span>
              <span className="text-emerald-300 text-2xl">🌱</span>
            </div>
            <p className="text-emerald-600/60 text-xs font-medium uppercase tracking-widest">
              Upstate Titans Green Cycle • Making our planet greener, one gram at a time.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-emerald-700/80 text-xs font-semibold">
              <a href="#" className="hover:text-emerald-900 transition-colors">Privacy</a>
              <a href="#" className="hover:text-emerald-900 transition-colors">Safety Warnings</a>
              <a href="#" className="hover:text-emerald-900 transition-colors">Partner with Us</a>
              <a href="#" className="hover:text-emerald-900 transition-colors">Affiliate Program</a>
            </div>
            <p className="text-[10px] text-emerald-400 font-medium max-w-sm">
              © 2024 Upstate Titans Green Cycle. All rights reserved. 
              Advertising and brand partnerships powered by eco-innovation.
            </p>
          </div>
        </footer>
      </main>

      {/* Persistent CTA - Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 glass-morphism border-t border-emerald-100 px-6 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => setActiveTab(AppTab.FINDER)}
          className={`flex flex-col items-center gap-1 ${activeTab === AppTab.FINDER ? 'text-emerald-600' : 'text-emerald-300'}`}
        >
          <span className="text-xl">📍</span>
          <span className="text-[10px] font-bold">Find</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.GUIDE)}
          className={`flex flex-col items-center gap-1 ${activeTab === AppTab.GUIDE ? 'text-emerald-600' : 'text-emerald-300'}`}
        >
          <span className="text-xl">📖</span>
          <span className="text-[10px] font-bold">Guide</span>
        </button>
        <button 
          onClick={() => setActiveTab(AppTab.ASSISTANT)}
          className={`flex flex-col items-center gap-1 ${activeTab === AppTab.ASSISTANT ? 'text-emerald-600' : 'text-emerald-300'}`}
        >
          <span className="text-xl">✨</span>
          <span className="text-[10px] font-bold">AI Helper</span>
        </button>
      </div>
    </div>
  );
}

export default App;
