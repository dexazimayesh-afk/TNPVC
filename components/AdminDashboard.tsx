
import React from 'react';
import { AppTab, QuoteLead } from '../types';
import { 
  Users, Activity, Database, Server, Globe, LogOut, Search, MapPin, Bike, Zap
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area
} from 'recharts';

interface AdminDashboardProps {
  leads: QuoteLead[];
  onNavigate: (tab: AppTab) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ leads, onNavigate, onLogout }) => {
  const chartData = [
    { name: 'Mon', users: 400 },
    { name: 'Tue', users: 520 },
    { name: 'Wed', users: 480 },
    { name: 'Thu', users: 600 },
    { name: 'Fri', users: 750 },
    { name: 'Sat', users: 900 },
    { name: 'Sun', users: 820 },
  ];

  return (
    <div className="bg-[#F8F9FD] min-h-screen pb-10">
      {/* Dynamic Admin Navbar */}
      <div className="bg-[#0A0F1E] text-white px-6 py-8 border-b border-white/10 sticky top-0 z-50 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#5D5FEF] rounded-2xl flex items-center justify-center shadow-lg shadow-[#5D5FEF]/30">
            <Activity size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-white">DEXAZ COMMAND</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <p className="text-[9px] font-black uppercase tracking-[0.2em] text-[#5D5FEF]">Fleet Active • v2.5.0</p>
            </div>
          </div>
        </div>
        <button 
          onClick={onLogout}
          className="p-3 bg-white/5 hover:bg-red-500/20 text-white/60 hover:text-red-500 rounded-2xl transition-all border border-white/5"
        >
          <LogOut size={20} />
        </button>
      </div>

      <div className="p-6 space-y-8">
        {/* Fleet Quick Stats */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Bike className="text-[#5D5FEF]" size={20} />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Captains Live</span>
            </div>
            <p className="text-3xl font-black text-[#2D3436]">42</p>
            <p className="text-[8px] text-green-500 font-bold uppercase mt-1">92% Operational</p>
          </div>
          <div className="bg-[#5D5FEF] p-6 rounded-[2rem] shadow-lg shadow-[#5D5FEF]/20 text-white">
            <div className="flex items-center gap-3 mb-4 text-white/60">
              <Zap size={20} />
              <span className="text-[10px] font-black uppercase tracking-widest">Active Requests</span>
            </div>
            <p className="text-3xl font-black">18</p>
            <p className="text-[8px] text-white/60 font-bold uppercase mt-1">4 Pending Assignment</p>
          </div>
        </section>

        {/* Fleet Map/Status Simulation */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-[#2D3436] uppercase tracking-widest">Real-time Deployment</h3>
              <button className="text-[9px] font-black text-[#5D5FEF] uppercase tracking-widest">View Map</button>
           </div>
           <div className="space-y-4">
             {[
               { name: 'Anbu V.', status: 'Heading to site', time: '12m ago', color: 'text-orange-500' },
               { name: 'Muthu K.', status: 'On Break', time: '4m ago', color: 'text-gray-400' },
               { name: 'Rajesh S.', status: 'Measurement Complete', time: 'Just now', color: 'text-green-500' }
             ].map((cap, i) => (
               <div key={i} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                      <Bike size={16} className="text-gray-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#2D3436]">{cap.name}</p>
                      <p className={`text-[9px] font-black uppercase ${cap.color}`}>{cap.status}</p>
                    </div>
                  </div>
                  <span className="text-[8px] text-gray-300 font-bold">{cap.time}</span>
               </div>
             ))}
           </div>
        </div>

        {/* Global Traffic Insights */}
        <div className="bg-white p-7 rounded-[2.5rem] shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-[#5D5FEF] rounded-xl flex items-center justify-center">
                <Users size={22} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#2D3436]">System Throughput</h3>
                <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">Site Visits & Conversions</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-lg font-black text-[#2D3436]">12,504</p>
              <p className="text-[8px] text-green-500 font-black uppercase tracking-widest">+24% UP</p>
            </div>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5D5FEF" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#5D5FEF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F3F4" />
                <XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{stroke: '#5D5FEF', strokeWidth: 1}} />
                <Area type="monotone" dataKey="users" stroke="#5D5FEF" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
