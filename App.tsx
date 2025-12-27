
import React, { useState, useEffect } from 'react';
import { AppTab, QuoteLead } from './types';
import { Language } from './translations';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './components/HomeScreen';
import TrackingScreen from './components/TrackingScreen';
import PortfolioScreen from './components/PortfolioScreen';
import PromotionScreen from './components/PromotionScreen';
import ContactScreen from './components/ContactScreen';
import AdminDashboard from './components/AdminDashboard';
import DesignStudio from './components/DesignStudio';
import LoginScreen from './components/LoginScreen';
import SettingsScreen from './components/SettingsScreen';
import PrivacyScreen from './components/PrivacyScreen';
import Navigation from './components/Navigation';
import AIAssistant from './components/AIAssistant';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);
  const [leads, setLeads] = useState<QuoteLead[]>([]);
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleAddLead = (lead: Omit<QuoteLead, 'id' | 'status' | 'date'>) => {
    const newLead: QuoteLead = {
      ...lead,
      id: Math.random().toString(36).substr(2, 9),
      status: 'new',
      date: new Date().toLocaleDateString()
    };
    setLeads(prev => [newLead, ...prev]);
  };

  const handleLogin = (email: string, adminStatus: boolean) => {
    setIsAuthenticated(true);
    setIsAdmin(adminStatus);
    if (adminStatus) {
      setActiveTab(AppTab.ADMIN);
    } else {
      setActiveTab(AppTab.HOME);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setActiveTab(AppTab.HOME);
  };

  if (showSplash) return <SplashScreen />;
  if (!isAuthenticated) return <LoginScreen onLogin={handleLogin} />;

  const isRTL = lang === 'ar';

  const renderScreen = () => {
    switch (activeTab) {
      case AppTab.HOME: return <HomeScreen onNavigate={setActiveTab} />;
      case AppTab.TRACKING: return <TrackingScreen onNavigate={setActiveTab} />;
      case AppTab.STUDIO: return <DesignStudio onNavigate={setActiveTab} />;
      case AppTab.PORTFOLIO: return <PortfolioScreen onNavigate={setActiveTab} />;
      case AppTab.PROMOTION: return <PromotionScreen onNavigate={setActiveTab} />;
      case AppTab.CONTACT: return <ContactScreen onNavigate={setActiveTab} />;
      case AppTab.ADMIN: return <AdminDashboard leads={leads} onNavigate={setActiveTab} onLogout={handleLogout} />;
      case AppTab.SETTINGS: return (
        <SettingsScreen 
          onNavigate={setActiveTab} 
          onLogout={handleLogout} 
          currentLang={lang} 
          onLangChange={setLang} 
        />
      );
      case AppTab.PRIVACY: return <PrivacyScreen onNavigate={setActiveTab} />;
      default: return <HomeScreen onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className={`flex flex-col min-h-screen max-w-md mx-auto bg-[#FAFAFA] shadow-2xl relative text-[#2D3436] transition-all ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      <main key={activeTab} className="flex-grow pb-24 overflow-y-auto no-scrollbar animate-slide-in">
        {renderScreen()}
      </main>
      <AIAssistant />
      {!isAdmin && <Navigation activeTab={activeTab} onTabChange={setActiveTab} lang={lang} />}
    </div>
  );
};

export default App;
