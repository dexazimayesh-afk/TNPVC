
import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, Chrome, Apple, ShieldAlert, UserPlus, Fingerprint, Zap } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (email: string, isAdmin: boolean) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Specific Admin Credentials Check
    if (email === 'dexaz.studio.official@gmail.com' && password === 'TNPVC DEXAZ') {
      onLogin(email, true);
    } else {
      if (email && (password || isRegistering)) {
        onLogin(email, false);
      } else {
        setError('Please enter valid credentials.');
      }
    }
  };

  const quickAdmin = () => {
    setEmail('dexaz.studio.official@gmail.com');
    setPassword('TNPVC DEXAZ');
  };

  const quickGuest = () => {
    onLogin('guest@tnpvc.com', false);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col p-6 justify-center relative overflow-hidden">
      {/* Background Decor - Scaled Down */}
      <div className="absolute top-[-5%] left-[-5%] w-48 h-48 bg-[#5D5FEF]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-5%] right-[-5%] w-56 h-56 bg-[#25006E]/5 rounded-full blur-3xl"></div>

      <div className="relative z-10 animate-in fade-in slide-in-from-bottom-2 duration-500 max-w-sm mx-auto w-full">
        <div className="mb-8 flex flex-col items-center">
          <div 
            className="w-16 h-16 bg-gradient-to-br from-[#5D5FEF] to-[#25006E] shadow-xl flex flex-col items-center justify-center p-1.5 mb-4 rotate-3 hover:rotate-0 transition-transform duration-500"
            style={{ borderRadius: '0% 45% 45% 45%' }}
          >
            <span className="text-white font-black text-[8px] leading-none">TN-PVC</span>
            <span className="text-white text-[7px] italic opacity-80">Interiors</span>
          </div>
          <h1 className="text-xl font-black text-[#2D3436] tracking-tight text-center">
            {isRegistering ? 'Create Account' : 'TNPVC Enterprise'}
          </h1>
          <p className="text-gray-400 text-[9px] font-black uppercase tracking-[0.2em] mt-1.5">
            {isRegistering ? 'Join the PVC Revolution' : 'Secure Design Gateway'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {error && (
            <div className="bg-red-50 border border-red-100 p-3.5 rounded-2xl flex items-center gap-2.5 text-red-500 text-[9px] font-black uppercase tracking-wider animate-pulse">
              <ShieldAlert size={14} />
              {error}
            </div>
          )}
          
          <div className="group">
            <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1.5 ml-1 group-focus-within:text-[#5D5FEF] transition-colors">Credential Email</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#5D5FEF] transition-colors">
                <Mail size={14} />
              </div>
              <input 
                required
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-gray-100 px-11 py-3.5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#5D5FEF]/5 focus:border-[#5D5FEF] transition-all text-[11px] font-bold text-[#2D3436] shadow-sm"
                placeholder="email@example.com"
              />
            </div>
          </div>

          <div className="group">
            <label className="text-[8px] font-black text-gray-400 uppercase tracking-widest block mb-1.5 ml-1 group-focus-within:text-[#5D5FEF] transition-colors">Access Key</label>
            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#5D5FEF] transition-colors">
                <Lock size={14} />
              </div>
              <input 
                required={!isRegistering}
                type={showPassword ? "text" : "password"} 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-gray-100 px-11 py-3.5 rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#5D5FEF]/5 focus:border-[#5D5FEF] transition-all text-[11px] font-bold text-[#2D3436] shadow-sm"
                placeholder="••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#5D5FEF]"
              >
                {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-[#2D3436] text-white rounded-2xl font-black tracking-widest uppercase text-[9px] flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition-all mt-2 hover:bg-[#5D5FEF]"
          >
            {isRegistering ? <UserPlus size={14} /> : <Fingerprint size={14} />} 
            {isRegistering ? 'INITIALIZE ACCOUNT' : 'SECURE ACCESS'}
          </button>
        </form>

        {/* Quick Access Section - More compact */}
        <div className="mt-6 space-y-2.5">
          <div className="flex items-center gap-2 px-1">
            <Zap size={10} className="text-[#5D5FEF]" />
            <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">System Shortcuts</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button 
              onClick={quickAdmin}
              className="py-2.5 bg-blue-50 text-[#5D5FEF] rounded-xl text-[8px] font-black uppercase tracking-wider border border-blue-100 hover:bg-blue-100 transition-colors"
            >
              Fill Admin
            </button>
            <button 
              onClick={quickGuest}
              className="py-2.5 bg-gray-100 text-[#2D3436] rounded-xl text-[8px] font-black uppercase tracking-wider border border-gray-200 hover:bg-gray-200 transition-colors"
            >
              Guest Login
            </button>
          </div>
        </div>

        <div className="mt-7">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-[1px] bg-gray-100 flex-1"></div>
            <span className="text-[7px] font-black text-gray-300 uppercase tracking-widest">External Identity</span>
            <div className="h-[1px] bg-gray-100 flex-1"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2.5 py-3 bg-white border border-gray-100 rounded-2xl text-[9px] font-bold text-gray-500 hover:bg-gray-50 transition-all shadow-sm">
              <Chrome size={14} className="text-red-500" /> Google
            </button>
            <button className="flex items-center justify-center gap-2.5 py-3 bg-white border border-gray-100 rounded-2xl text-[9px] font-bold text-gray-500 hover:bg-gray-50 transition-all shadow-sm">
              <Apple size={14} className="text-black" /> Apple
            </button>
          </div>
        </div>

        <p className="mt-8 text-center text-[8px] text-gray-400 font-bold uppercase tracking-widest">
          {isRegistering ? 'Already have an account?' : 'Need system access?'} 
          <span 
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
            }}
            className="text-[#5D5FEF] ml-1.5 cursor-pointer underline underline-offset-2"
          >
            {isRegistering ? 'Login Now' : 'Register Here'}
          </span>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
