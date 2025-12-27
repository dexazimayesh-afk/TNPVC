
import React from 'react';
import { AppTab } from '../types';
import { 
  ShieldCheck, 
  Award, 
  Star, 
  Settings, 
  Zap, 
  Building2, 
  Phone,
  CheckCircle,
  LayoutGrid,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Play
} from 'lucide-react';
import { TESTIMONIALS } from '../constants';

interface HomeScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="flex flex-col pb-6 bg-[#FAFAFA] transition-colors duration-500">
      {/* Sticky Premium Header */}
      <header className="px-6 py-6 flex justify-between items-center bg-white/70 backdrop-blur-xl border-b border-gray-100/50 sticky top-0 z-40 transition-all">
        <div className="flex items-center gap-4">
          <div 
            className="w-14 h-14 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] shadow-xl flex flex-col items-center justify-center p-2"
            style={{ borderRadius: '0% 100% 100% 100%' }}
          >
            <span className="text-white font-black text-[9px] leading-none">TN-PVC</span>
          </div>
          <div className="flex flex-col">
            <span className="font-black text-[#2D3436] text-lg leading-tight tracking-tight">TNPVC</span>
            <span className="text-[#5D5FEF] text-[9px] font-black tracking-[0.2em] uppercase">Interiors</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate(AppTab.CONTACT)}
            className="w-14 h-14 bg-gray-50 text-gray-400 hover:text-[#5D5FEF] hover:bg-blue-50 rounded-2xl border border-gray-100 transition-all flex items-center justify-center shadow-sm"
          >
            <Phone size={24} />
          </button>
          <button 
            onClick={() => onNavigate(AppTab.SETTINGS)} 
            className="w-12 h-12 flex items-center justify-center text-gray-300 hover:text-[#2D3436] transition-all"
          >
            <Settings size={28} />
          </button>
        </div>
      </header>

      {/* Hero Section - High Impact Architecture */}
      <section className="px-6 pt-6 mb-10">
        <div className="relative h-[480px] rounded-[3.5rem] overflow-hidden shadow-2xl group border-4 border-white">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80" 
            alt="Premium Interior" 
            className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436]/90 via-[#2D3436]/20 to-transparent"></div>
          <div className="absolute bottom-12 left-10 right-10 animate-in slide-in-from-bottom-8 duration-700">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
              <Sparkles size={16} className="text-yellow-400" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest">Live Project Tracking</span>
            </div>
            <h2 className="text-white text-5xl font-black leading-[1.05] mb-8 tracking-tighter">
              Designing <br/>
              <span className="text-[#5D5FEF]">Excellence.</span>
            </h2>
            <button 
              onClick={() => onNavigate(AppTab.TRACKING)}
              className="bg-white text-[#2D3436] px-10 py-5 rounded-[2rem] text-[11px] font-black tracking-widest uppercase flex items-center gap-3 hover:bg-[#5D5FEF] hover:text-white hover:scale-105 transition-all shadow-2xl active:scale-95"
            >
              Track Live Map <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Key Benefits - Minimal Grid */}
      <section className="px-6 grid grid-cols-4 gap-4 mb-12">
        {[
          { icon: ShieldCheck, label: 'Waterproof' },
          { icon: Award, label: '10Y Warranty' },
          { icon: LayoutGrid, label: 'Bespoke' },
          { icon: Building2, label: 'Eco-Grade' }
        ].map((item, idx) => (
          <div key={idx} className="flex flex-col items-center gap-3">
            <div className={`w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-md border border-gray-100 text-[#5D5FEF] transition-transform hover:scale-110`}>
              <item.icon size={36} strokeWidth={1.5} />
            </div>
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest text-center">{item.label}</span>
          </div>
        ))}
      </section>

      {/* Project Media Spotlight */}
      <section className="px-6 mb-12 text-left">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl font-black text-[#2D3436] tracking-tight">Project Media</h3>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest mt-2">Cinematic Walkthroughs</p>
          </div>
          <button 
            onClick={() => onNavigate(AppTab.PORTFOLIO)}
            className="text-[11px] font-black text-[#5D5FEF] uppercase tracking-widest flex items-center gap-2 hover:translate-x-2 transition-transform origin-right"
          >
            View All <ChevronRight size={18} />
          </button>
        </div>
        
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 px-1">
          {[
            { 
              id: 1, 
              title: "The Golden Kitchen", 
              duration: "0:45", 
              img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80" 
            },
            { 
              id: 2, 
              title: "Wardrobe Logic", 
              duration: "1:12", 
              img: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=600&q=80" 
            },
            { 
              id: 3, 
              title: "False Ceiling Glow", 
              duration: "0:58", 
              img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80" 
            }
          ].map((media) => (
            <div key={media.id} className="min-w-[280px] group relative h-80 rounded-[3rem] overflow-hidden shadow-xl flex-shrink-0 active:scale-95 transition-transform border border-white">
              <img 
                src={media.img} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                alt={media.title} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute top-8 right-8">
                 <div className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-full text-[10px] font-black tracking-widest uppercase border border-white/30 shadow-lg">
                   {media.duration}
                 </div>
              </div>

              {/* Central Play Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-2xl rounded-full flex items-center justify-center border border-white/40 text-white shadow-3xl scale-90 group-hover:scale-100 transition-transform">
                  <Play size={36} fill="currentColor" className="ml-1" />
                </div>
              </div>
              
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="text-white text-lg font-bold leading-tight">{media.title}</h4>
                <p className="text-white/60 text-[10px] font-black uppercase tracking-widest mt-2">Walkthrough Clip</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="px-6 mb-12">
        <div className="relative overflow-hidden bg-[#0A0F1E] rounded-[3.5rem] p-10 shadow-3xl border border-white/5">
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-[#5D5FEF]/20 rounded-full blur-3xl"></div>
          <div className="relative z-10 text-left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-yellow-400 border border-white/10">
                <Zap size={24} fill="currentColor" />
              </div>
              <span className="text-[10px] font-black text-[#5D5FEF] uppercase tracking-[0.25em]">Limited Time Opportunity</span>
            </div>
            <h3 className="text-white text-3xl font-black leading-tight mb-8">Elevate your workspace <br/>with 15% Savings.</h3>
            <div className="flex gap-4">
              <button 
                onClick={() => onNavigate(AppTab.PROMOTION)}
                className="bg-[#5D5FEF] text-white px-10 py-5 rounded-[2rem] text-[11px] font-black tracking-widest uppercase shadow-2xl hover:bg-white hover:text-[#5D5FEF] hover:scale-105 transition-all"
              >
                View Promotions
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 mb-14">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-2xl font-black text-[#2D3436] tracking-tight">Client Trust</h3>
          <div className="flex gap-2 text-yellow-400">
            {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
          </div>
        </div>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-8 px-1">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="min-w-[320px] bg-white p-10 rounded-[3.5rem] border border-gray-100 shadow-xl text-left hover:shadow-2xl transition-all">
              <div className="flex items-center gap-5 mb-8">
                <img src={t.image} className="w-16 h-16 rounded-[1.5rem] object-cover shadow-md border-2 border-gray-50" alt={t.name} />
                <div className="text-left">
                  <h4 className="text-base font-black text-[#2D3436]">{t.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <CheckCircle size={14} className="text-green-500" />
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{t.location} • Verified</span>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed font-medium italic">"{t.comment}"</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="px-6 mb-12">
        <div className="bg-white p-12 rounded-[3.5rem] text-center border border-gray-100 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h4 className="text-3xl font-black text-[#2D3436] relative z-10 mb-6 tracking-tight">Ready for a <br/>Transformation?</h4>
          <p className="text-sm text-gray-400 font-medium relative z-10 mb-10 max-w-[240px] mx-auto">Join 500+ satisfied homeowners who chose premium TNPVC.</p>
          <button 
            onClick={() => onNavigate(AppTab.PROMOTION)}
            className="px-14 py-6 bg-[#2D3436] text-white rounded-[2.5rem] text-[11px] font-black uppercase tracking-[0.25em] shadow-2xl hover:bg-[#5D5FEF] hover:scale-105 transition-all relative z-10 active:scale-95"
          >
            Explore Deals
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomeScreen;
