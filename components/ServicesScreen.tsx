
import React, { useState } from 'react';
import { SERVICES, FAQS } from '../constants';
import { 
  CookingPot, 
  DoorOpen, 
  Layout, 
  Monitor, 
  Bed, 
  Sofa, 
  Building2, 
  Hammer,
  ArrowRight,
  ArrowLeft,
  HelpCircle,
  Plus,
  Minus
} from 'lucide-react';
import { AppTab } from '../types';

interface ServicesScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const iconMap: any = { CookingPot, DoorOpen, Layout, Monitor, Bed, Sofa, Building2, Hammer };

const ServicesScreen: React.FC<ServicesScreenProps> = ({ onNavigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="p-6">
      <header className="mb-12">
        <div className="flex items-center gap-6 mb-6">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-4 bg-gray-50 hover:bg-blue-50 rounded-2xl transition-all border border-gray-100 back-btn-animation shadow-sm"
          >
            <ArrowLeft size={28} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-4xl font-black text-[#2D3436] tracking-tight">Our Services</h2>
        </div>
        <div className="w-16 h-1.5 bg-[#5D5FEF] rounded-full mt-2 ml-20"></div>
      </header>

      {/* Services List */}
      <div className="space-y-6 mb-16">
        {SERVICES.map((service) => {
          const Icon = iconMap[service.icon];
          return (
            <div key={service.id} className="bg-white rounded-[2.5rem] p-7 flex gap-7 border border-gray-100 shadow-md hover:border-[#5D5FEF]/30 transition-all group">
              <div className="w-24 h-24 bg-blue-50 rounded-3xl flex items-center justify-center text-[#5D5FEF] shadow-inner group-hover:scale-110 transition-transform">
                <Icon size={48} strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <h3 className="font-black text-[#2D3436] text-xl group-hover:text-[#5D5FEF] transition-colors">{service.title}</h3>
                <p className="text-xs text-gray-500 mt-2.5 leading-relaxed font-medium">{service.description}</p>
                <div className="mt-5 flex items-center gap-2 text-[#5D5FEF] font-black text-[10px] uppercase tracking-widest">
                  View Specifications <ArrowRight size={14} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* PVC Knowledge Base (FAQ) */}
      <section className="mb-14">
        <div className="flex items-center gap-4 mb-8 px-4">
          <HelpCircle className="text-[#5D5FEF]" size={28} />
          <h3 className="text-2xl font-black text-[#2D3436]">PVC Hub</h3>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white border border-gray-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <button 
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-6 flex justify-between items-center text-left"
              >
                <span className="text-sm font-black text-[#2D3436] pr-4">{faq.question}</span>
                {openFaq === idx ? <Minus size={20} className="text-[#5D5FEF]" /> : <Plus size={20} className="text-gray-300" />}
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2 duration-300">
                  <p className="text-xs text-gray-500 leading-relaxed pt-4 border-t border-gray-50 font-medium">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
      
      <div className="mt-8 p-10 bg-[#0A0F1E] rounded-[3.5rem] text-center border border-white/5 shadow-3xl">
        <h4 className="font-black text-white text-2xl tracking-tight">Bespoke Design?</h4>
        <p className="text-[11px] text-white/40 mt-3 px-6 uppercase font-black tracking-widest">Consult our lead architects today.</p>
        <button 
          onClick={() => onNavigate(AppTab.PROMOTION)}
          className="mt-10 px-12 py-5 bg-[#5D5FEF] text-white rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-white hover:text-[#5D5FEF] transition-all shadow-2xl active:scale-95"
        >
          EXPLORE OFFERS
        </button>
      </div>
    </div>
  );
};

export default ServicesScreen;
