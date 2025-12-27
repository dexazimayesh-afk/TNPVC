
import React from 'react';
import { ArrowLeft, Ticket, Sparkles, Zap, ChevronRight, Star, Clock, Megaphone, ArrowUpRight } from 'lucide-react';
import { AppTab } from '../types';

interface PromotionScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const PROMOTIONS = [
  {
    id: 'promo-1',
    title: 'Gourmet Kitchen Pack',
    originalPrice: '₹1,25,000',
    promoPrice: '₹99,999',
    tag: 'Bestseller',
    img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80',
    description: 'Complete L-Shaped Modular Kitchen with soft-close PVC cabinets and marble-finish backsplashes.'
  },
  {
    id: 'promo-2',
    title: 'Executive Bedroom Suite',
    originalPrice: '₹85,000',
    promoPrice: '₹69,000',
    tag: 'Limited Deal',
    img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    description: 'Triple-door wardrobe + floating queen bed frame in textured royal walnut PVC finish.'
  },
  {
    id: 'promo-3',
    title: 'Living Glow Package',
    originalPrice: '₹45,000',
    promoPrice: '₹34,500',
    tag: 'Special Offer',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
    description: 'PVC False Ceiling with LED strip channels + Modern TV floating unit.'
  }
];

const PromotionScreen: React.FC<PromotionScreenProps> = ({ onNavigate }) => {
  return (
    <div className="p-6 pb-20">
      <header className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-3 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 shadow-sm"
          >
            <ArrowLeft size={24} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-black text-[#2D3436] tracking-tight">Paid Promotions</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
        <p className="text-gray-400 text-sm mt-4 ml-14 font-medium">Exclusive enterprise-grade interior promotions.</p>
      </header>

      {/* Hero Featured Deal */}
      <section className="mb-12">
        <div className="relative h-64 rounded-[3rem] overflow-hidden shadow-2xl group border-4 border-white">
          <img 
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
            alt="Main Promotion"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436] via-[#2D3436]/40 to-transparent"></div>
          
          <div className="absolute top-6 left-6">
            <div className="px-4 py-1.5 bg-yellow-400 text-[#2D3436] rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg animate-pulse">
              <Zap size={14} fill="currentColor" /> Flash Sale
            </div>
          </div>

          <div className="absolute bottom-8 left-8 right-8">
            <h3 className="text-white text-2xl font-black leading-tight mb-2">Full Home 3BHK Pack</h3>
            <div className="flex items-center gap-3">
              <span className="text-white/60 text-sm line-through font-bold">₹4,50,000</span>
              <span className="text-white text-xl font-black">₹3,25,000</span>
            </div>
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-widest mt-3">Valid until end of month</p>
          </div>
        </div>
      </section>

      {/* Deals Grid */}
      <div className="space-y-8">
        <div className="flex items-center justify-between px-2">
          <h4 className="text-[12px] font-black text-gray-400 uppercase tracking-[0.2em]">Active Promotions</h4>
          <div className="flex items-center gap-2 text-[#5D5FEF]">
            <Megaphone size={16} />
            <span className="text-[10px] font-black uppercase">Ads Enabled</span>
          </div>
        </div>

        {PROMOTIONS.map((promo) => (
          <div key={promo.id} className="bg-white rounded-[2.5rem] border border-gray-100 shadow-xl overflow-hidden group hover:shadow-2xl transition-all">
            <div className="relative h-48 overflow-hidden">
              <img src={promo.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={promo.title} />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-gray-100">
                <span className="text-[9px] font-black text-[#5D5FEF] uppercase tracking-widest">{promo.tag}</span>
              </div>
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h5 className="text-lg font-black text-[#2D3436] tracking-tight">{promo.title}</h5>
                  <p className="text-xs text-gray-500 mt-2 leading-relaxed font-medium">{promo.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-400 line-through font-bold">{promo.originalPrice}</p>
                  <p className="text-xl font-black text-[#5D5FEF]">{promo.promoPrice}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 pt-6 border-t border-gray-50">
                <div className="flex items-center gap-2">
                  <Star size={16} className="text-yellow-400" fill="currentColor" />
                  <span className="text-[10px] font-black text-[#2D3436] uppercase tracking-widest">Premium QC</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-gray-400" />
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Ends in 2d</span>
                </div>
                <button 
                  onClick={() => onNavigate(AppTab.CONTACT)}
                  className="ml-auto bg-[#5D5FEF] text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 shadow-lg active:scale-95 transition-all"
                >
                  Book Promo <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Referral/Partner Card */}
      <div className="mt-12 bg-[#0A0F1E] p-10 rounded-[3.5rem] relative overflow-hidden text-center border border-white/5 shadow-3xl">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#5D5FEF]/10 rounded-full blur-3xl"></div>
        <Sparkles size={40} className="text-[#5D5FEF] mx-auto mb-6" />
        <h4 className="text-white text-2xl font-black tracking-tight">Enterprise Referrals</h4>
        <p className="text-white/40 text-[10px] font-bold uppercase tracking-widest mt-4 px-6 leading-relaxed">
          Recommend TNPVC to a business partner and get ₹5,000 credit on your next renovation.
        </p>
        <button 
          onClick={() => onNavigate(AppTab.CONTACT)}
          className="mt-10 px-12 py-5 bg-white text-[#0A0F1E] rounded-[2rem] text-[11px] font-black uppercase tracking-widest hover:bg-[#5D5FEF] hover:text-white transition-all shadow-2xl active:scale-95"
        >
          CLAIM PARTNER PERK
        </button>
      </div>

      <div className="mt-12 text-center pb-10">
        <p className="text-[9px] text-gray-300 font-black uppercase tracking-[0.4em]">Promotions subject to T&C</p>
      </div>
    </div>
  );
};

export default PromotionScreen;
