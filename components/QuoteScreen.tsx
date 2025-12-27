
import React, { useState } from 'react';
import { Send, CheckCircle2, ArrowLeft } from 'lucide-react';
import { QuoteLead, AppTab } from '../types';

interface QuoteScreenProps {
  onSubmit: (lead: Omit<QuoteLead, 'id' | 'status' | 'date'>) => void;
  onNavigate: (tab: AppTab) => void;
}

const QuoteScreen: React.FC<QuoteScreenProps> = ({ onSubmit, onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-10 flex flex-col items-center justify-center min-h-[80vh] text-center animate-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 border border-green-100 shadow-sm">
          <CheckCircle2 size={56} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-bold text-[#2D3436]">Quote Requested!</h2>
        <p className="text-gray-400 mt-4 leading-relaxed px-4">
          Expert consultation is on its way, <span className="text-[#2D3436] font-bold">{formData.name}</span>. Expect a callback within 24 hours.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-10 px-10 py-4 bg-[#5D5FEF] text-white rounded-2xl font-black text-xs tracking-widest uppercase shadow-lg hover:scale-105 transition-all"
        >
          SUBMIT ANOTHER
        </button>
      </div>
    );
  }

  return (
    <div className="p-6">
      <header className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation"
          >
            <ArrowLeft size={20} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-bold text-[#2D3436]">Get a Quote</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
        <p className="text-gray-400 text-sm mt-4 ml-14">Elevate your interiors. Start your PVC journey today.</p>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Full Name</label>
          <input 
            required
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full bg-white border border-gray-200 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 focus:border-[#5D5FEF] transition-all text-sm text-[#2D3436] placeholder-gray-300"
            placeholder="e.g. Rahul Sharma"
          />
        </div>

        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Phone</label>
          <input 
            required
            type="tel" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full bg-white border border-gray-200 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 text-sm text-[#2D3436]"
            placeholder="+91"
          />
        </div>

        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Email</label>
          <input 
            required
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full bg-white border border-gray-200 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 text-sm text-[#2D3436]"
            placeholder="email@example.com"
          />
        </div>

        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Project Location</label>
          <input 
            required
            type="text" 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            className="w-full bg-white border border-gray-200 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 text-sm text-[#2D3436]"
            placeholder="City, Area"
          />
        </div>

        <div>
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] block mb-2">Message</label>
          <textarea 
            rows={4}
            value={formData.message}
            onChange={(e) => setFormData({...formData, message: e.target.value})}
            className="w-full bg-white border border-gray-200 px-5 py-4 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#5D5FEF]/20 text-sm text-[#2D3436] resize-none"
            placeholder="Specific requirements..."
          ></textarea>
        </div>

        <button 
          type="submit"
          className="w-full py-5 bg-gradient-to-r from-[#5D5FEF] to-[#25006E] text-white rounded-[1.5rem] font-black tracking-widest uppercase text-xs flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
        >
          <Send size={18} /> GENERATE FREE QUOTE
        </button>
      </form>
    </div>
  );
};

export default QuoteScreen;
