
import React from 'react';
import { AppTab } from '../types';

interface HeaderProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 glass-morphism py-4 px-6 mb-6">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-emerald-200">
              UT
            </div>
            <div>
              <h1 className="text-xl font-bold font-outfit text-emerald-900 leading-tight">Upstate Titans</h1>
              <p className="text-xs text-emerald-600 font-medium">Green Cycle Waste Management</p>
            </div>
          </div>
        </div>

        <nav className="flex bg-emerald-50 rounded-full p-1 border border-emerald-100 shadow-inner">
          {[
            { id: AppTab.FINDER, label: 'Find Centers', icon: '📍' },
            { id: AppTab.GUIDE, label: 'Waste Guide', icon: '📖' },
            { id: AppTab.ASSISTANT, label: 'AI Helper', icon: '✨' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 text-sm font-semibold ${
                activeTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-md transform scale-105'
                  : 'text-emerald-700 hover:bg-emerald-100/50'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
