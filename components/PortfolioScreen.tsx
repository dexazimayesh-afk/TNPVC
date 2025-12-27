
import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AppTab } from '../types';

interface PortfolioScreenProps {
  onNavigate: (tab: AppTab) => void;
}

const CATEGORIES = ['All', 'Kitchen', 'Bedroom', 'Office', 'Living'];

const PROJECTS = [
  { id: 1, title: 'Modern Modular Kitchen', category: 'Kitchen', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=400&q=80' },
  { id: 2, title: 'Teak Finish Wardrobe', category: 'Bedroom', img: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=400&q=80' },
  { id: 3, title: 'Corporate PVC Cabin', category: 'Office', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80' },
  { id: 4, title: 'Luxurious TV Wall', category: 'Living', img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=400&q=80' },
  { id: 5, title: 'Elegant False Ceiling', category: 'Living', img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=400&q=80' },
  { id: 6, title: 'Space-Saving Bed', category: 'Bedroom', img: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=400&q=80' },
];

const PortfolioScreen: React.FC<PortfolioScreenProps> = ({ onNavigate }) => {
  const [activeCat, setActiveCat] = useState('All');

  const filtered = activeCat === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCat);

  return (
    <div className="p-6">
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation"
          >
            <ArrowLeft size={20} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-bold text-[#2D3436]">Project Showcase</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
        <p className="text-gray-400 text-sm mt-3 leading-relaxed ml-14">Explore our gallery of high-end PVC transformations.</p>
      </header>

      {/* Category Filter */}
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-6">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCat(cat)}
            className={`px-5 py-2.5 rounded-2xl text-[10px] font-black tracking-widest uppercase transition-all shrink-0 border ${
              activeCat === cat 
                ? 'bg-[#5D5FEF] text-white border-[#5D5FEF] shadow-lg scale-105' 
                : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="columns-2 gap-4 space-y-4 pb-10">
        {filtered.map(project => (
          <div key={project.id} className="relative group overflow-hidden rounded-[1.5rem] shadow-sm border border-gray-100 bg-white">
            <img 
              src={project.img} 
              alt={project.title} 
              className="w-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2D3436] via-transparent to-transparent opacity-0 group-hover:opacity-90 transition-opacity p-4 flex flex-col justify-end">
              <span className="text-[9px] text-[#5D5FEF] font-black uppercase tracking-widest mb-1">{project.category}</span>
              <h4 className="text-white text-xs font-bold leading-tight">{project.title}</h4>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="py-20 text-center text-gray-300">
          <p className="font-bold text-sm">No projects found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default PortfolioScreen;
