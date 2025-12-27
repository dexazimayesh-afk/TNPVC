
import React, { useState } from 'react';
import { 
  ArrowLeft, User, Bell, Shield, Globe, HelpCircle, LogOut, 
  ChevronRight, Building2, CreditCard, X, Check, Sparkles, Mic, Eye
} from 'lucide-react';
import { AppTab } from '../types';
import { Language, languageNames, translations } from '../translations';

interface SettingsScreenProps {
  onNavigate: (tab: AppTab) => void;
  onLogout: () => void;
  currentLang: Language;
  onLangChange: (lang: Language) => void;
}

const SettingsScreen: React.FC<SettingsScreenProps> = ({ 
  onNavigate, onLogout, currentLang, onLangChange 
}) => {
  const [notifications, setNotifications] = useState(true);
  const [multimodalAI, setMultimodalAI] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);

  const t = translations[currentLang];
  const isRTL = currentLang === 'ar';

  const SettingItem = ({ icon: Icon, title, subtitle, action, value, isToggle }: any) => (
    <div 
      onClick={!isToggle ? action : undefined}
      className={`flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 mb-3 hover:border-[#5D5FEF]/20 transition-all ${!isToggle && 'cursor-pointer active:scale-95'}`}
    >
      <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse text-right' : ''}`}>
        <div className="w-10 h-10 bg-blue-50 text-[#5D5FEF] rounded-xl flex items-center justify-center shrink-0">
          <Icon size={20} />
        </div>
        <div className="text-left">
          <h4 className="text-sm font-bold text-[#2D3436]">{title}</h4>
          {subtitle && <p className="text-[10px] text-gray-400 font-medium">{subtitle}</p>}
        </div>
      </div>
      {isToggle ? (
        <button 
          onClick={(e) => { e.stopPropagation(); action(); }}
          className={`w-12 h-6 rounded-full transition-all relative ${value ? 'bg-[#5D5FEF]' : 'bg-gray-200'}`}
        >
          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value ? (isRTL ? 'left-1' : 'right-1') : (isRTL ? 'right-1' : 'left-1')}`}></div>
        </button>
      ) : (
        <ChevronRight size={18} className={`text-gray-300 ${isRTL ? 'rotate-180' : ''}`} />
      )}
    </div>
  );

  return (
    <div className="p-6 pb-12 animate-slide-in">
      <header className="mb-8">
        <div className={`flex items-center gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation"
          >
            <ArrowLeft size={20} className={`text-[#5D5FEF] ${isRTL ? 'rotate-180' : ''}`} />
          </button>
          <h2 className="text-3xl font-bold text-[#2D3436]">{t.headers.settings}</h2>
        </div>
        <div className={`w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ${isRTL ? 'mr-14 ml-auto' : 'ml-14'}`}></div>
      </header>

      {/* Profile Section */}
      <section className="mb-10">
        <div className="bg-gradient-to-br from-[#5D5FEF] to-[#25006E] p-8 rounded-[2.5rem] text-white flex items-center gap-6 shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl border border-white/30 flex items-center justify-center overflow-hidden shrink-0">
            <User size={40} className="text-white" />
          </div>
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <h3 className="text-xl font-bold">Aravind Kumar</h3>
            <p className="text-white/60 text-xs font-bold uppercase tracking-widest mt-1">Premium Client</p>
            <button className="mt-3 px-4 py-1.5 bg-white/10 hover:bg-white/20 rounded-full border border-white/20 text-[9px] font-black uppercase tracking-widest transition-all">
              {t.actions.editProfile}
            </button>
          </div>
        </div>
      </section>

      {/* Experience Architecture */}
      <section className="mb-8">
        <h3 className={`text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 mx-2 ${isRTL ? 'text-right' : ''}`}>Experience Architecture</h3>
        <SettingItem 
          icon={Sparkles} 
          title="Enhanced AI Engine" 
          subtitle="Unlock Audio & Visual Analysis" 
          isToggle 
          value={multimodalAI} 
          action={() => setMultimodalAI(!multimodalAI)} 
        />
        {multimodalAI && (
          <div className="flex gap-3 mb-6 animate-in slide-in-from-top-4 duration-500">
            <div className="flex-1 bg-white p-4 rounded-2xl border border-[#5D5FEF]/30 flex items-center gap-3">
              <Mic size={14} className="text-[#5D5FEF]" />
              <span className="text-[10px] font-bold text-[#2D3436]">Voice Ready</span>
            </div>
            <div className="flex-1 bg-white p-4 rounded-2xl border border-[#5D5FEF]/30 flex items-center gap-3">
              <Eye size={14} className="text-[#5D5FEF]" />
              <span className="text-[10px] font-bold text-[#2D3436]">Vision Core</span>
            </div>
          </div>
        )}
        <SettingItem 
          icon={Globe} 
          title={t.headers.language} 
          subtitle={languageNames[currentLang].native} 
          action={() => setShowLangModal(true)} 
        />
        <SettingItem 
          icon={Bell} 
          title="Project Updates" 
          subtitle="Real-time push notifications" 
          isToggle 
          value={notifications} 
          action={() => setNotifications(!notifications)} 
        />
      </section>

      {/* Support */}
      <section className="mb-8">
        <h3 className={`text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 mx-2 ${isRTL ? 'text-right' : ''}`}>Enterprise Support</h3>
        <SettingItem icon={CreditCard} title="Subscription & Billing" />
        <SettingItem 
          icon={Shield} 
          title="Privacy & Security" 
          subtitle="Manage data & access protocols"
          action={() => onNavigate(AppTab.PRIVACY)}
        />
        <SettingItem icon={HelpCircle} title="Contact Concierge" />
      </section>

      {/* Logout */}
      <button 
        onClick={onLogout}
        className="w-full flex items-center justify-center gap-3 p-5 bg-red-50 text-red-500 rounded-2xl font-black text-xs uppercase tracking-widest border border-red-100 hover:bg-red-500 hover:text-white transition-all shadow-sm"
      >
        <LogOut size={18} className={isRTL ? 'rotate-180' : ''} /> {t.actions.logout}
      </button>

      {/* Language Selection Modal */}
      {showLangModal && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom-10 duration-500">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-black text-[#2D3436]">{t.headers.language}</h3>
              <button onClick={() => setShowLangModal(false)} className="p-2 bg-gray-50 rounded-xl">
                <X size={20} className="text-gray-400" />
              </button>
            </div>
            
            <div className="space-y-3">
              {(Object.keys(languageNames) as Language[]).map((key) => (
                <button
                  key={key}
                  onClick={() => {
                    onLangChange(key);
                    setShowLangModal(false);
                  }}
                  className={`w-full p-5 rounded-2xl border transition-all flex items-center justify-between ${
                    currentLang === key 
                      ? 'bg-blue-50 border-[#5D5FEF] shadow-sm' 
                      : 'bg-white border-gray-100 hover:border-gray-300'
                  }`}
                >
                  <div className="flex flex-col items-start text-left">
                    <span className="text-sm font-black text-[#2D3436]">{languageNames[key].native}</span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">{languageNames[key].english}</span>
                  </div>
                  {currentLang === key && <Check size={20} className="text-[#5D5FEF]" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="mt-10 text-center">
        <p className="text-[8px] text-gray-300 font-black uppercase tracking-[0.4em]">TNPVC INTERIORS • v2.4.0</p>
        <p className="text-[7px] text-gray-300 font-medium mt-1">© 2024 TN-PVC SOLUTIONS LTD.</p>
      </div>
    </div>
  );
};

export default SettingsScreen;
