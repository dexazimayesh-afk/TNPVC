
import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  MapPin, 
  Navigation as NavIcon, 
  Activity, 
  CheckCircle2, 
  Clock, 
  Building2,
  Search,
  ChevronRight,
  Sparkles,
  Bike,
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  X
} from 'lucide-react';
import { AppTab } from '../types';

interface TrackingScreenProps {
  onNavigate: (tab: AppTab) => void;
}

interface Captain {
  id: string;
  name: string;
  type: 'Worker' | 'Dealer' | 'Engineer';
  rating: number;
  latOffset: number;
  lngOffset: number;
  status: 'idle' | 'heading_to_client' | 'at_site';
}

const CAPTAINS: Captain[] = [
  { id: 'CAP-701', name: 'Muthu K.', type: 'Worker', rating: 4.8, latOffset: 0.005, lngOffset: 0.002, status: 'idle' },
  { id: 'CAP-822', name: 'Rajesh S.', type: 'Dealer', rating: 4.9, latOffset: -0.003, lngOffset: 0.008, status: 'idle' },
  { id: 'CAP-104', name: 'Anbu V.', type: 'Engineer', rating: 4.7, latOffset: 0.001, lngOffset: -0.006, status: 'idle' },
];

const BikeCaptainIcon = ({ size = 60, className = "" }) => (
  <div className={`relative ${className}`} style={{ width: size, height: size }}>
    {/* SVG of a Bike Rider from behind */}
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
      {/* Bike Body */}
      <path d="M30 85C30 85 35 60 50 60C65 60 70 85 70 85" stroke="#2D3436" strokeWidth="8" strokeLinecap="round"/>
      <circle cx="50" cy="90" r="8" fill="#2D3436"/>
      {/* Rider Back/Torso */}
      <path d="M35 60L40 30H60L65 60H35Z" fill="#5D5FEF"/>
      {/* TNPVC Logo on T-Shirt Back */}
      <path d="M45 35C45 35 45 52 50 52C55 52 55 35 55 35C55 35 55 35 50 30C45 35 45 35 45 35Z" fill="white"/>
      <path d="M48 44V48" stroke="#5D5FEF" strokeWidth="1" strokeLinecap="round"/>
      {/* Helmet */}
      <path d="M42 30C42 22 58 22 58 30H42Z" fill="#25006E"/>
      <rect x="44" y="28" width="12" height="4" fill="#2D3436" rx="1"/>
    </svg>
  </div>
);

const TrackingScreen: React.FC<TrackingScreenProps> = ({ onNavigate }) => {
  const [userLocation, setUserLocation] = useState<{lat: number, lng: number} | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [assignedCaptain, setAssignedCaptain] = useState<Captain | null>(null);
  const [searchStatus, setSearchStatus] = useState('Finding nearest Captain...');
  const [step, setStep] = useState<'map' | 'searching' | 'assigned'>('map');

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      });
    }
  }, []);

  const handleRequestService = () => {
    setIsSearching(true);
    setStep('searching');
    
    // Simulate Rapido-style booking flow
    setTimeout(() => setSearchStatus('Assigning TNPVC Site Engineer...'), 1500);
    setTimeout(() => setSearchStatus('Anbu V. is on the way!'), 3000);
    setTimeout(() => {
      setAssignedCaptain(CAPTAINS[2]);
      setStep('assigned');
      setIsSearching(false);
    }, 4500);
  };

  const handleCancel = () => {
    setStep('map');
    setAssignedCaptain(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA]">
      <header className="p-6 pb-2 sticky top-0 bg-white/80 backdrop-blur-xl z-30 border-b border-gray-100/50">
        <div className="flex items-center gap-4 mb-2">
          <button 
            onClick={() => onNavigate(AppTab.HOME)}
            className="p-3 bg-gray-50 hover:bg-blue-50 rounded-xl transition-all border border-gray-100 shadow-sm"
          >
            <ArrowLeft size={24} className="text-[#5D5FEF]" />
          </button>
          <h2 className="text-2xl font-black text-[#2D3436] tracking-tight">Fleet Tracking</h2>
        </div>
      </header>

      <div className="flex-grow flex flex-col relative">
        {/* Map Area */}
        <div className="flex-grow relative bg-[#E5E7EB] overflow-hidden">
          {/* Simulated Map Grid */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#5D5FEF_1px,transparent_1px)] [background-size:40px_40px]"></div>
          
          {/* User Marker */}
          {userLocation && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
              <div className="relative">
                <div className="w-6 h-6 bg-[#5D5FEF] rounded-full border-4 border-white shadow-xl animate-pulse"></div>
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg shadow-md border border-gray-100">
                  <span className="text-[8px] font-black uppercase text-[#2D3436]">Your Site</span>
                </div>
              </div>
            </div>
          )}

          {/* Captain Markers */}
          {step === 'map' && CAPTAINS.map((cap, idx) => (
            <div 
              key={cap.id}
              className="absolute animate-bounce"
              style={{ 
                top: `${40 + (cap.latOffset * 2000)}%`, 
                left: `${50 + (cap.lngOffset * 2000)}%`,
                animationDelay: `${idx * 0.3}s`
              }}
            >
              <BikeCaptainIcon size={50} />
              <div className="bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full border border-gray-100 shadow-sm -mt-2">
                <span className="text-[7px] font-black text-[#5D5FEF] uppercase">{cap.name}</span>
              </div>
            </div>
          ))}

          {/* Assigned Captain Moving toward user */}
          {step === 'assigned' && assignedCaptain && (
            <div className="absolute top-1/3 left-1/3 animate-pulse transition-all duration-[10s] ease-linear" style={{ top: '45%', left: '45%' }}>
               <BikeCaptainIcon size={70} className="drop-shadow-[0_0_20px_rgba(93,95,239,0.5)]" />
               <div className="bg-[#2D3436] text-white px-3 py-1 rounded-full shadow-xl -mt-2 text-center">
                 <p className="text-[8px] font-black uppercase tracking-widest">{assignedCaptain.name}</p>
                 <p className="text-[6px] opacity-60">ARRIVING IN 4 MINS</p>
               </div>
            </div>
          )}
        </div>

        {/* Searching Overlay */}
        {step === 'searching' && (
          <div className="absolute inset-0 z-40 bg-[#0A0F1E]/95 backdrop-blur-md flex flex-col items-center justify-center p-10 text-center">
             <div className="relative mb-12">
                <div className="absolute inset-0 bg-[#5D5FEF]/20 rounded-full blur-3xl animate-pulse"></div>
                <div className="animate-bounce">
                  <BikeCaptainIcon size={180} />
                </div>
                {/* Circular search progress */}
                <div className="absolute -inset-10 border-4 border-[#5D5FEF]/20 border-t-[#5D5FEF] rounded-full animate-spin"></div>
             </div>
             <h3 className="text-white text-2xl font-black mb-4 tracking-tight">{searchStatus}</h3>
             <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em] mb-12">Connecting to live fleet</p>
             
             <button 
               onClick={handleCancel}
               className="px-10 py-4 border border-white/10 text-white/60 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
             >
               CANCEL REQUEST
             </button>
          </div>
        )}

        {/* Action Panel */}
        <div className="bg-white rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.1)] p-8 z-20">
          {step === 'map' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center px-2">
                <div>
                  <h3 className="text-xl font-black text-[#2D3436] tracking-tight">Request Site Visit</h3>
                  <p className="text-xs text-gray-400 font-medium">Captains nearby are ready for measurements.</p>
                </div>
                <div className="w-12 h-12 bg-blue-50 text-[#5D5FEF] rounded-2xl flex items-center justify-center">
                  <Bike size={24} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={handleRequestService}
                  className="bg-[#5D5FEF] text-white p-6 rounded-[2rem] flex flex-col items-center gap-3 shadow-lg shadow-[#5D5FEF]/30 active:scale-95 transition-all"
                >
                  <Building2 size={24} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Site Measurement</span>
                </button>
                <button 
                  onClick={handleRequestService}
                  className="bg-white border border-gray-100 p-6 rounded-[2rem] flex flex-col items-center gap-3 shadow-sm hover:border-[#5D5FEF] active:scale-95 transition-all"
                >
                  <Sparkles size={24} className="text-yellow-400" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Expert Consult</span>
                </button>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-2xl">
                <ShieldCheck size={20} className="text-green-500" />
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">TNPVC Verified Safety Protocols Enabled</p>
              </div>
            </div>
          )}

          {step === 'assigned' && assignedCaptain && (
            <div className="space-y-6 animate-in slide-in-from-bottom-10 duration-500">
               <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center border-2 border-white shadow-xl">
                      <BikeCaptainIcon size={50} />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-[#2D3436]">{assignedCaptain.name}</h3>
                      <p className="text-[10px] text-[#5D5FEF] font-black uppercase tracking-widest">{assignedCaptain.type} • ⭐ {assignedCaptain.rating}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-12 h-12 bg-gray-50 text-[#5D5FEF] rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm active:scale-90">
                      <PhoneCall size={20} />
                    </button>
                    <button className="w-12 h-12 bg-green-50 text-green-600 rounded-2xl border border-green-100 flex items-center justify-center shadow-sm active:scale-90">
                      <MessageCircle size={20} />
                    </button>
                  </div>
               </div>

               <div className="bg-gray-50 rounded-[2rem] p-6">
                 <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Task Status</span>
                    <span className="text-[10px] font-black text-[#5D5FEF] uppercase tracking-widest animate-pulse">Heading to Site</span>
                 </div>
                 <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-[#5D5FEF] w-1/2 transition-all duration-1000"></div>
                 </div>
               </div>

               <button 
                 onClick={handleCancel}
                 className="w-full py-4 bg-gray-100 text-gray-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-50 hover:text-red-500 transition-all"
               >
                 CANCEL APPOINTMENT
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackingScreen;
