
export type Language = 'en' | 'ta' | 'ml' | 'te' | 'hi' | 'ar';

export interface Translations {
  nav: {
    home: string;
    tracking: string;
    studio: string;
    portfolio: string;
    quote: string;
  };
  headers: {
    welcome: string;
    settings: string;
    liveTracking: string;
    getQuote: string;
    language: string;
  };
  actions: {
    logout: string;
    editProfile: string;
    save: string;
    cancel: string;
    explore: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: { home: 'Home', tracking: 'Live Map', studio: 'Studio', portfolio: 'Work', quote: 'Paid Promos' },
    headers: { welcome: 'Welcome Back', settings: 'Settings', liveTracking: 'Live Tracking', getQuote: 'Paid Promotions', language: 'App Language' },
    actions: { logout: 'Terminate Session', editProfile: 'Edit Profile', save: 'Save', cancel: 'Cancel', explore: 'Explore Tracking' }
  },
  ta: {
    nav: { home: 'முகப்பு', tracking: 'நேரடி வரைபடம்', studio: 'ஸ்டுடியோ', portfolio: 'வேலைகள்', quote: 'விளம்பரங்கள்' },
    headers: { welcome: 'நல்வரவு', settings: 'அமைப்புகள்', liveTracking: 'நேரடி கண்காணிப்பு', getQuote: 'கட்டண விளம்பரங்கள்', language: 'பயன்பாட்டு மொழி' },
    actions: { logout: 'அமர்வு முடிவு', editProfile: 'சுயவிவரம் திருத்து', save: 'சேமி', cancel: 'ரத்து', explore: 'கண்காணிப்பை ஆராயுங்கள்' }
  },
  ml: {
    nav: { home: 'ഹോം', tracking: 'ലൈവ് മാപ്പ്', studio: 'സ്റ്റുഡിയോ', portfolio: 'വർക്കുകൾ', quote: 'പ്രൊമോഷനുകൾ' },
    headers: { welcome: 'സ്വാഗതം', settings: 'ക്രമീകരണങ്ങൾ', liveTracking: 'ലൈവ് ട്രാക്കിംഗ്', getQuote: 'പെയ്ഡ് പ്രൊമോഷനുകൾ', language: 'ആപ്പ് ഭാഷ' },
    actions: { logout: 'പുറത്തുകടക്കുക', editProfile: 'പ്രൊഫൈൽ മാറ്റുക', save: 'സേവ്', cancel: 'റദ്ദാക്കുക', explore: 'ട്രാക്കിംഗ് കാണുക' }
  },
  te: {
    nav: { home: 'హోమ్', tracking: 'లైవ్ మ్యాప్', studio: 'స్టూడియో', portfolio: 'పనులు', quote: 'ప్రమోషన్లు' },
    headers: { welcome: 'స్వాగతం', settings: 'సెట్టింగులు', liveTracking: 'లైవ్ ట్రాకింగ్', getQuote: 'పెయిడ్ ప్రమోషన్లు', language: 'యాప్ భాష' },
    actions: { logout: 'ముగించు', editProfile: 'ప్రొఫైల్ సవరించండి', save: 'సేవ్', cancel: 'రద్దు', explore: 'ట్రాకింగ్ చూడండి' }
  },
  hi: {
    nav: { home: 'होम', tracking: 'लाइव मैप', studio: 'स्टूडियो', portfolio: 'कार्य', quote: 'प्रमोशन' },
    headers: { welcome: 'स्वागत है', settings: 'सेटिंग्स', liveTracking: 'लाइव ट्रैकिंग', getQuote: 'भुगतान प्रमोशन', language: 'ऐप की भाषा' },
    actions: { logout: 'लॉग आउट', editProfile: 'प्रोफ़ाइल बदलें', save: 'सहेजें', cancel: 'रद्द करें', explore: 'ट्रैकिंग देखें' }
  },
  ar: {
    nav: { home: 'الرئيسية', tracking: 'الخريطة', studio: 'الاستوديو', portfolio: 'أعمالنا', quote: 'الترقيات' },
    headers: { welcome: 'مرحباً بعودتك', settings: 'الإعدادات', liveTracking: 'التتبع المباشر', getQuote: 'العروض المدفوعة', language: 'لغة التطبيق' },
    actions: { logout: 'إنهاء الجلسة', editProfile: 'تعديل الملف الشخصي', save: 'حفظ', cancel: 'إلغاء', explore: 'استكشاف التتبع' }
  }
};

export const languageNames: Record<Language, { native: string; english: string }> = {
  en: { native: 'English', english: 'English' },
  ta: { native: 'தமிழ்', english: 'Tamil' },
  ml: { native: 'മലയാളം', english: 'Malayalam' },
  te: { native: 'తెలుగు', english: 'Telugu' },
  hi: { native: 'हिन्दी', english: 'Hindi' },
  ar: { native: 'العربية', english: 'Arabic' }
};
