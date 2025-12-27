
import React, { useState } from 'react';
import { ArrowLeft, Box, Sparkles, ChevronRight, Rotate3D, Layout, Maximize2 } from 'lucide-react';
import { AppTab } from '../types';
import { TEXTURES } from '../constants';

interface DesignStudioProps {
  onNavigate: (tab: AppTab) => void;
}

type FurnitureType = 'wardrobe' | 'kitchen';

const DesignStudio: React.FC<DesignStudioProps> = ({ onNavigate }) => {
  const [selectedTexture, setSelectedTexture] = useState(TEXTURES[0]);
  const [furnitureType, setFurnitureType] = useState<FurnitureType>('wardrobe');
  const [rotation, setRotation] = useState(-15);

  const furnitureModels = {
    wardrobe: {
      name: 'Executive Wardrobe',
      description: 'Triple-door modular PVC system'
    },
    kitchen: {
      name: 'Gourmet Base Unit',
      description: 'Waterproof modular kitchen cabinet'
    }
  };

  return (
    <div className="p-6">
      <header className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-2 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 back-btn-animation shadow-sm"
          >
            <ArrowLeft size={20} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-3xl font-black text-[#2D3436] tracking-tight">Design Studio</h2>
        </div>
        <div className="w-12 h-1 bg-[#5D5FEF] rounded-full mt-2 ml-14"></div>
      </header>

      {/* Model Selection Tabs */}
      <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-2xl">
        <button 
          onClick={() => setFurnitureType('wardrobe')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${furnitureType === 'wardrobe' ? 'bg-white text-[#5D5FEF] shadow-sm' : 'text-gray-400'}`}
        >
          <Box size={14} /> Wardrobe
        </button>
        <button 
          onClick={() => setFurnitureType('kitchen')}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${furnitureType === 'kitchen' ? 'bg-white text-[#5D5FEF] shadow-sm' : 'text-gray-400'}`}
        >
          <Layout size={14} /> Kitchen
        </button>
      </div>

      {/* 3D Visualizer Area */}
      <div className="bg-[#0A0F1E] rounded-[2.5rem] shadow-2xl overflow-hidden mb-8 relative border border-white/5">
        <div className="h-[400px] relative flex items-center justify-center overflow-hidden perspective-[1000px]">
          {/* Simulated 3D Model using SVG and CSS Transforms */}
          <div 
            className="relative transition-transform duration-700 ease-out preserve-3d"
            style={{ transform: `rotateY(${rotation}deg) rotateX(5deg)` }}
          >
            {/* 3D Wardrobe Model */}
            {furnitureType === 'wardrobe' && (
              <div className="w-48 h-72 relative">
                {/* Side Panel */}
                <div className="absolute right-full h-full w-8 bg-black/40 origin-right -rotate-y-90"></div>
                {/* Main Texture Panels (Doors) */}
                <div className="flex w-full h-full gap-0.5 relative shadow-2xl">
                   {[1, 2, 3].map((i) => (
                     <div key={i} className="flex-1 relative overflow-hidden border-r border-black/10">
                        <img 
                          src={selectedTexture.image} 
                          className="w-full h-full object-cover grayscale-[0.2]" 
                          alt="door" 
                        />
                        {/* Highlights & Shadows for 3D effect */}
                        <div className="absolute inset-y-0 left-0 w-[1px] bg-white/20"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/10"></div>
                        {/* Handles */}
                        <div className="absolute top-1/2 -translate-y-1/2 right-2 w-1 h-12 bg-gray-300 rounded-full shadow-md border border-white/20"></div>
                     </div>
                   ))}
                </div>
                {/* Top Lid */}
                <div className="absolute bottom-full w-full h-8 bg-black/20 origin-bottom rotate-x-90"></div>
              </div>
            )}

            {/* 3D Kitchen Cabinet Model */}
            {furnitureType === 'kitchen' && (
              <div className="w-64 h-48 relative">
                {/* Countertop */}
                <div className="absolute bottom-full w-full h-4 bg-[#F1F3F4] shadow-lg rounded-t-sm border-b border-gray-300"></div>
                {/* Base Unit Panels */}
                <div className="flex w-full h-full gap-0.5">
                   {[1, 2].map((i) => (
                     <div key={i} className="flex-1 relative overflow-hidden border-r border-black/10">
                        <img 
                          src={selectedTexture.image} 
                          className="w-full h-full object-cover" 
                          alt="drawer" 
                        />
                        {/* Highlights & Shadows */}
                        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30"></div>
                        {/* Drawer Handle */}
                        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-20 h-1.5 bg-gray-200 rounded-full shadow-inner border border-white/20"></div>
                     </div>
                   ))}
                </div>
              </div>
            )}
          </div>

          {/* Viewer Controls Overlay */}
          <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center pointer-events-none">
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 pointer-events-auto">
              <span className="text-[8px] font-black text-white/60 uppercase tracking-widest block mb-1">View Angle</span>
              <input 
                type="range" 
                min="-45" 
                max="45" 
                value={rotation}
                onChange={(e) => setRotation(parseInt(e.target.value))}
                className="w-24 accent-[#5D5FEF]"
              />
            </div>
            <div className="flex gap-2 pointer-events-auto">
               <button className="w-10 h-10 bg-[#5D5FEF] text-white rounded-xl flex items-center justify-center shadow-lg">
                 <Rotate3D size={18} />
               </button>
               <button className="w-10 h-10 bg-white/10 text-white rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20">
                 <Maximize2 size={18} />
               </button>
            </div>
          </div>

          {/* Model Info Badge */}
          <div className="absolute top-8 left-8 pointer-events-none">
            <span className="text-[10px] font-black text-[#5D5FEF] uppercase tracking-widest bg-white/90 px-4 py-1.5 rounded-full shadow-lg border border-white">
              {furnitureModels[furnitureType].name}
            </span>
            <p className="text-white/40 text-[8px] font-bold uppercase tracking-widest mt-2 ml-1">
              {furnitureModels[furnitureType].description}
            </p>
          </div>
        </div>
        
        <div className="p-6 bg-[#161D2F] flex items-center justify-between border-t border-white/5">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/20">
               <img src={selectedTexture.image} className="w-full h-full object-cover" />
             </div>
             <div>
               <p className="text-white text-[10px] font-black uppercase tracking-wider">{selectedTexture.name}</p>
               <p className="text-[#5D5FEF] text-[8px] font-bold uppercase tracking-tighter">Selected Finish</p>
             </div>
          </div>
          <button className="text-white text-[9px] font-black uppercase tracking-widest flex items-center gap-2 hover:text-[#5D5FEF] transition-colors">
            SAVE RENDER <Sparkles size={14} className="text-[#5D5FEF]" />
          </button>
        </div>
      </div>

      {/* Texture Catalog */}
      <div className="flex justify-between items-end mb-4 px-2">
        <h3 className="text-xs font-black text-[#2D3436] uppercase tracking-[0.2em]">Material Library</h3>
        <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">4 Samples Available</span>
      </div>
      
      <div className="grid grid-cols-2 gap-4 pb-10">
        {TEXTURES.map((texture) => (
          <button
            key={texture.id}
            onClick={() => setSelectedTexture(texture)}
            className={`p-1 rounded-3xl transition-all ${
              selectedTexture.id === texture.id 
                ? 'ring-2 ring-[#5D5FEF] ring-offset-4 scale-95 shadow-xl' 
                : 'hover:scale-105 opacity-70 hover:opacity-100'
            }`}
          >
            <div className="relative h-32 rounded-[1.5rem] overflow-hidden shadow-sm border border-gray-100 bg-white">
              <img src={texture.image} className="w-full h-full object-cover" alt={texture.name} />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white text-[9px] font-black tracking-widest uppercase text-left">{texture.name}</p>
                <div className="flex items-center gap-1 mt-0.5">
                   <div className="w-1 h-1 bg-[#5D5FEF] rounded-full"></div>
                   <p className="text-white/60 text-[7px] font-bold uppercase">{texture.type}</p>
                </div>
              </div>
              {selectedTexture.id === texture.id && (
                <div className="absolute top-2 right-2 bg-[#5D5FEF] text-white p-1 rounded-lg">
                  <Sparkles size={10} />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Professional Call to Action */}
      <div className="p-8 bg-[#2D3436] rounded-[2.5rem] text-center shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-br from-[#5D5FEF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <h4 className="text-white font-black text-xl tracking-tight relative z-10">Bespoke Architectural Plan</h4>
        <p className="text-white/50 text-[9px] mt-2 px-6 leading-relaxed uppercase font-bold tracking-[0.2em] relative z-10">
          Get a professional 3D layout of your space with technical specifications.
        </p>
        <button 
          onClick={() => onNavigate(AppTab.PROMOTION)}
          className="mt-8 w-full py-5 bg-[#5D5FEF] text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg hover:bg-white hover:text-[#5D5FEF] transition-all relative z-10 active:scale-95"
        >
          CLAIM RENDER DEAL
        </button>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
      `}</style>
    </div>
  );
};

export default DesignStudio;
