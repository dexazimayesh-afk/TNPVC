
import React, { useState } from 'react';
import { 
  ArrowLeft, ShieldCheck, Lock, EyeOff, Trash2, 
  Fingerprint, Smartphone, Database, AlertCircle, 
  ChevronRight, Info, CheckCircle2
} from 'lucide-react';
import { AppTab } from '../types';

interface PrivacyScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ onNavigate }) => {
  const [biometrics, setBiometrics] = useState(false);
  const [twoFactor, setTwoFactor] = useState(false);
  const [shareUsage, setShareUsage] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const ControlItem = ({ icon: Icon, title, subtitle, value, action }: any) => (
    <div className="flex items-center justify-between p-5 bg-white rounded-2xl border border-gray-100 mb-3 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-blue-50 text-[#5D5FEF] rounded-xl flex items-center justify-center shrink-0">
          <Icon size={20} />
        </div>
        <div>
          <h4 className="text-sm font-bold text-[#2D3436]">{title}</h4>
          <p className="text-[9px] text-gray-400 font-medium leading-tight">{subtitle}</p>
        </div>
      </div>
      <button 
        onClick={action}
        className={`w-12 h-6 rounded-full transition-all relative ${value ? 'bg-[#5D5FEF]' : 'bg-gray-200'}`}
      >
        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${value ? 'right-1' : 'left-1'}`}></div>
      </button>
    </div>
  );

  const PolicyLink = ({ title, desc }: any) => (
    <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-transparent hover:border-gray-200 transition-all cursor-pointer group mb-3">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm text-gray-400">
          <Info size={18} />
        </div>
        <div>
          <h4 className="text-xs font-bold text-[#2D3436]">{title}</h4>
          <p className="text-[8px] text-gray-400 uppercase font-black tracking-widest mt-0.5">{desc}</p>
        </div>
      </div>
      <ChevronRight size={14} className="text-gray-300 group-hover:text-[#5D5FEF] transition-all" />
    </div>
  );

  return (
    <div className="p-6 pb-12 animate-slide-in">
      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.SETTINGS)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation"
          >
            <ArrowLeft size={20} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-bold text-[#2D3436]">Security Lab</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
        <p className="text-gray-400 text-sm mt-4 ml-14 leading-relaxed">Advanced protection for your premium interior data.</p>
      </header>

      {/* Security Status Card */}
      <section className="mb-10">
        <div className="bg-[#2D3436] p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <ShieldCheck size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#5D5FEF] rounded-2xl flex items-center justify-center shadow-lg shadow-[#5D5FEF]/30">
                <Lock size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold">Encrypted Vault</h3>
                <p className="text-[8px] text-green-400 font-black uppercase tracking-[0.2em]">End-to-End Secure</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Last Breach Check</p>
                <p className="text-xs font-bold">12m ago • Clean</p>
              </div>
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                <p className="text-[8px] text-white/40 font-black uppercase tracking-widest mb-1">Keys Active</p>
                <p className="text-xs font-bold">AES-256 GCM</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Protocols */}
      <section className="mb-8">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 mx-2">Access Protocols</h3>
        <ControlItem 
          icon={Fingerprint} 
          title="Biometric Lock" 
          subtitle="Use FaceID or Fingerprint" 
          value={biometrics} 
          action={() => setBiometrics(!biometrics)} 
        />
        <ControlItem 
          icon={Smartphone} 
          title="Two-Factor Auth" 
          subtitle="Secure SMS verification" 
          value={twoFactor} 
          action={() => setTwoFactor(!twoFactor)} 
        />
      </section>

      {/* Data Governance */}
      <section className="mb-8">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 mx-2">Data Governance</h3>
        <ControlItem 
          icon={Database} 
          title="Telemetry Upload" 
          subtitle="Anonymous usage analytics" 
          value={shareUsage} 
          action={() => setShareUsage(!shareUsage)} 
        />
        <div className="p-5 bg-white rounded-2xl border border-gray-100 flex items-center justify-between group cursor-pointer hover:border-red-200 transition-all shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center shrink-0">
              <EyeOff size={20} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#2D3436]">Incognito Browsing</h4>
              <p className="text-[9px] text-gray-400 font-medium">Clear history on exit</p>
            </div>
          </div>
          <ChevronRight size={16} className="text-gray-300 group-hover:text-red-500 transition-all" />
        </div>
      </section>

      {/* Legal & Policy */}
      <section className="mb-10">
        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 mx-2">Transparency</h3>
        <PolicyLink title="TNPVC Privacy Policy" desc="v2.1 Update • 4 min read" />
        <PolicyLink title="Design Service Agreement" desc="Terms of Engagement" />
        <PolicyLink title="Data Processing Addendum" desc="Enterprise Level" />
      </section>

      {/* Dangerous Zone */}
      <section className="mb-12">
        <h3 className="text-[10px] font-black text-red-400 uppercase tracking-[0.2em] mb-4 mx-2">Risk Zone</h3>
        <button 
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full p-5 bg-red-50 text-red-500 rounded-2xl font-black text-xs uppercase tracking-widest border border-red-100 flex items-center justify-center gap-3 hover:bg-red-500 hover:text-white transition-all shadow-sm"
        >
          <Trash2 size={18} /> TERMINATE ACCOUNT
        </button>
        <p className="text-[8px] text-gray-400 text-center mt-4 uppercase font-bold tracking-widest">
          Action is irreversible. All design data will be purged.
        </p>
      </section>

      {/* Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-6 animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in duration-500 text-center">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-xl font-black text-[#2D3436] mb-2">Final Warning</h3>
            <p className="text-sm text-gray-500 leading-relaxed mb-8">
              Deleting your account will permanently erase your 3D PVC visualizations and custom quote history. Are you sure?
            </p>
            <div className="space-y-3">
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full py-4 bg-[#2D3436] text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl active:scale-95 transition-all"
              >
                KEEP ACCOUNT
              </button>
              <button 
                onClick={() => setShowDeleteConfirm(false)}
                className="w-full py-4 bg-white text-red-500 rounded-2xl font-black text-[10px] uppercase tracking-widest border border-red-100 hover:bg-red-50 transition-all"
              >
                CONFIRM PURGE
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="text-center">
        <p className="text-[8px] text-gray-300 font-black uppercase tracking-[0.4em]">ARCHITECTURE SECURITY CORE • SEC-7</p>
      </div>
    </div>
  );
};

export default PrivacyScreen;
