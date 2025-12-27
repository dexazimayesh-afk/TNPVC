
import React from 'react';
import { AppTab } from '../types';
import { NAV_ITEMS } from '../constants';
import { Language, translations } from '../translations';

interface NavigationProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  lang: Language;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange, lang }) => {
  if (activeTab === AppTab.ADMIN) return null;

  const t = translations[lang];

  const getLabel = (tab: AppTab) => {
    switch(tab) {
      case AppTab.HOME: return t.nav.home;
      case AppTab.TRACKING: return t.nav.tracking;
      case AppTab.STUDIO: return t.nav.studio;
      case AppTab.PORTFOLIO: return t.nav.portfolio;
      case AppTab.PROMOTION: return t.nav.quote;
      default: return '';
    }
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-3xl border-t border-gray-100 flex justify-around items-center py-4 px-4 shadow-[0_-15px_50px_rgba(0,0,0,0.08)] z-40 transition-colors duration-500">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.tab;
        return (
          <button
            key={item.tab}
            onClick={() => onTabChange(item.tab)}
            className={`flex flex-col items-center justify-center w-20 transition-all duration-300 ${
              isActive ? 'text-[#5D5FEF]' : 'text-gray-400'
            }`}
          >
            <div className={`p-3 rounded-[1.25rem] transition-all duration-300 ${
              isActive ? 'bg-blue-50 shadow-inner scale-110' : 'hover:bg-gray-50'
            }`}>
              <Icon size={28} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[9px] font-black mt-2 uppercase tracking-[0.15em] ${isActive ? 'opacity-100' : 'opacity-60'}`}>
              {getLabel(item.tab)}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export default Navigation;
