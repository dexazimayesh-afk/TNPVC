
import React from 'react';
import { Phone, MessageSquare, Mail, MapPin, Globe, ExternalLink, Facebook, Instagram, Linkedin, ArrowLeft } from 'lucide-react';
import { AppTab } from '../types';

interface ContactScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const ContactScreen: React.FC<ContactScreenProps> = ({ onNavigate }) => {
  return (
    <div className="p-6 pb-12">
      <header className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation"
          >
            <ArrowLeft size={20} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-bold text-[#2D3436]">Get In Touch</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
        <p className="text-gray-400 text-sm mt-4 ml-14">Corporate support available 24/7 for our clients.</p>
      </header>

      <div className="space-y-4">
        {/* Contact Cards */}
        <a href="tel:+919876543210" className="flex items-center gap-5 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm active:bg-gray-50 transition-all group">
          <div className="w-14 h-14 bg-blue-50 text-[#5D5FEF] rounded-2xl flex items-center justify-center group-hover:bg-[#5D5FEF] group-hover:text-white transition-all shadow-inner">
            <Phone size={26} />
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Call Expert</h4>
            <p className="text-sm font-bold text-[#2D3436]">+91 98765 43210</p>
          </div>
          <ExternalLink size={16} className="text-gray-300 group-hover:text-[#5D5FEF] transition-colors" />
        </a>

        <a href="https://wa.me/919876543210" className="flex items-center gap-5 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm active:bg-gray-50 transition-all group">
          <div className="w-14 h-14 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all shadow-inner">
            <MessageSquare size={26} />
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">WhatsApp</h4>
            <p className="text-sm font-bold text-[#2D3436]">Live Design Chat</p>
          </div>
          <ExternalLink size={16} className="text-gray-300 group-hover:text-green-500 transition-colors" />
        </a>

        <div className="flex items-center gap-5 p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="w-14 h-14 bg-indigo-50 text-[#5D5FEF] rounded-2xl flex items-center justify-center shadow-inner">
            <Mail size={26} />
          </div>
          <div className="flex-1">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Email</h4>
            <p className="text-sm font-bold text-[#2D3436]">info@tnpvcinteriors.com</p>
          </div>
        </div>

        <div className="p-6 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
          <div className="flex items-center gap-5 mb-5">
            <div className="w-14 h-14 bg-red-50 text-red-500 rounded-2xl flex items-center justify-center shadow-inner">
              <MapPin size={26} />
            </div>
            <div>
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">HQ Location</h4>
              <p className="text-sm font-bold text-[#2D3436]">Chennai, Tamil Nadu</p>
            </div>
          </div>
          <div className="h-44 bg-gray-50 rounded-3xl overflow-hidden relative group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=400&q=80" 
              alt="Map" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
            />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="px-6 py-3 bg-white text-[#5D5FEF] rounded-2xl shadow-lg text-[10px] font-black tracking-widest uppercase hover:scale-110 transition-transform">
                 LAUNCH MAPS
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Social Links */}
      <div className="mt-12 flex justify-center gap-8">
        <Facebook size={26} className="text-gray-300 hover:text-[#5D5FEF] transition-all cursor-pointer scale-100 hover:scale-125" />
        <Instagram size={26} className="text-gray-300 hover:text-[#5D5FEF] transition-all cursor-pointer scale-100 hover:scale-125" />
        <Linkedin size={26} className="text-gray-300 hover:text-[#5D5FEF] transition-all cursor-pointer scale-100 hover:scale-125" />
      </div>
    </div>
  );
};

export default ContactScreen;
