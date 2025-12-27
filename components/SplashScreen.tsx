
import React, { useEffect, useState } from 'react';

const SplashScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => (prev < 100 ? prev + 1 : 100));
    }, 20);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-white flex flex-col items-center justify-center z-50 overflow-hidden">
      {/* Background Subtle Gradient */}
      <div className="absolute top-[-20%] left-[-20%] w-full h-full bg-gradient-to-br from-[#5D5FEF]/5 to-transparent rounded-full blur-[120px]"></div>
      
      <div className="relative z-10 flex flex-col items-center animate-in fade-in zoom-in duration-1000">
        {/* Exact Teardrop Logo Shape from Image */}
        <div 
          className="w-44 h-44 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] shadow-[0_20px_50px_rgba(37,0,110,0.3)] flex flex-col items-center justify-center p-4 text-center transition-transform hover:scale-105 duration-500"
          style={{ borderRadius: '0% 100% 100% 100%' }}
        >
          <div className="text-white font-black text-4xl tracking-tighter leading-none mb-1 shadow-sm">
            TN-PVC
          </div>
          <div className="text-white font-serif text-2xl italic leading-none opacity-90">
            Interiors
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center">
          <h1 className="text-[#2D3436] text-xl font-black tracking-[0.2em] uppercase">TNPVC SOLUTIONS</h1>
          <p className="text-[#5D5FEF] text-[9px] font-black tracking-[0.4em] uppercase mt-2 opacity-60">
            Engineering Premium Spaces
          </p>
        </div>

        {/* Professional Progress Indicator */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 w-48">
          <div className="flex justify-between items-end mb-2">
            <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Initializing System</span>
            <span className="text-[8px] font-black text-[#5D5FEF]">{progress}%</span>
          </div>
          <div className="h-[2px] w-full bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#5D5FEF] to-[#25006E] transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 text-[7px] text-gray-300 font-black uppercase tracking-[0.5em]">
        © 2024 Enterprise Architecture
      </div>
    </div>
  );
};

export default SplashScreen;
