import React, { createContext, useContext, useState } from 'react';

const LANG_KEY = 'shobitha_language';

const translations = {
    en: {
        navHome: 'Home',
        navServices: 'Services',
        navBridal: 'Bridal',
        navStore: 'Store',
        navGallery: 'Gallery',
        navPricing: 'Pricing',
        navReviews: 'Reviews',
        navBlog: 'Blog',
        navContact: 'Contact',
        bookNow: 'Book Now',
        bookAppointment: 'Book Appointment',
        exploreServices: 'Explore Services',
        bridalStudio: 'Bridal Studio',
        searchServices: 'Search services (e.g. Haircut, Facial, Bridal...)',
        addToCombo: '+ Combo',
        addedCombo: '✓ Added',
        bookingBagTitle: 'Selected Treatments',
        bookComboNow: 'Book Selected Combo',
        bridalCustomizerTitle: 'Build Your Custom Bridal Package',
        bridalCustomizerSubtitle: 'Tick the bridal services you need & check your Muhurtham date availability instantly.',
        checkDateLabel: 'Your Wedding / Muhurtham Date',
        sendBridalQuote: 'Check Date & Send Quote on WhatsApp',
        quizTitle: 'Find Your Perfect Treatment',
        quizSubtitle: 'Answer 3 quick questions and we will recommend the best salon treatment for you.',
        giftTitle: 'Digital Salon & Bridal Gift Vouchers',
        giftSubtitle: 'Gift a relaxing spa, hair makeover, or bridal facial to someone special in Kanhangad.',
        installApp: 'Install App',
    },
    ml: {
        navHome: 'ഹോം',
        navServices: 'സേവനങ്ങൾ',
        navBridal: 'ബ്രൈഡൽ',
        navStore: 'സ്റ്റോർ',
        navGallery: 'ഗാലറി',
        navPricing: 'നിരക്കുകൾ',
        navReviews: 'റിവ്യൂസ്',
        navBlog: 'ബ്ലോഗ്',
        navContact: 'ബന്ധപ്പെടുക',
        bookNow: 'ബുക്ക് ചെയ്യുക',
        bookAppointment: 'അപ്പോയിന്റ്മെന്റ് ബുക്ക് ചെയ്യുക',
        exploreServices: 'സേവനങ്ങൾ കാണുക',
        bridalStudio: 'ബ്രൈഡൽ സ്റ്റുഡിയോ',
        searchServices: 'സേവനങ്ങൾ തിരയുക (ഹെയർകട്ട്, ഫേഷ്യൽ, ബ്രൈഡൽ...)',
        addToCombo: '+ കോംബോ',
        addedCombo: '✓ ചേർത്തു',
        bookingBagTitle: 'തിരഞ്ഞെടുത്ത സേവനങ്ങൾ',
        bookComboNow: 'കോംബോ ബുക്ക് ചെയ്യുക',
        bridalCustomizerTitle: 'നിങ്ങളുടെ ബ്രൈഡൽ പാക്കേജ് തിരഞ്ഞെടുക്കൂ',
        bridalCustomizerSubtitle: 'ആവശ്യമുള്ള ബ്രൈഡൽ സേവനങ്ങൾ ടിക്ക് ചെയ്ത് മുഹൂർത്തം തീയതി ലഭ്യത ഉടൻ പരിശോധിക്കാം.',
        checkDateLabel: 'വിവാഹ / മുഹൂർത്തം തീയതി',
        sendBridalQuote: 'തീയതിയും ക്വോട്ടും WhatsApp-ൽ അയക്കുക',
        quizTitle: 'നിങ്ങൾക്ക് അനുയോജ്യമായ ട്രീറ്റ്മെന്റ് കണ്ടെത്താം',
        quizSubtitle: '3 ചെറിയ ചോദ്യങ്ങൾക്ക് ഉത്തരം നൽകൂ — മികച്ച ട്രീറ്റ്മെന്റ് ഞങ്ങൾ നിർദ്ദേശിക്കാം.',
        giftTitle: 'സലൂൺ & ബ്രൈഡൽ ഗിഫ്റ്റ് വൗച്ചറുകൾ',
        giftSubtitle: 'പ്രിയപ്പെട്ടവർക്ക് സ്പാ, ഹെയർ മേക്ക്ഓവർ, അല്ലെങ്കിൽ ബ്രൈഡൽ ഫേഷ്യൽ സമ്മാനിക്കൂ.',
        installApp: 'ആപ്പ് ഇൻസ്റ്റാൾ',
    },
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        try {
            return localStorage.getItem(LANG_KEY) === 'ml' ? 'ml' : 'en';
        } catch (e) {
            return 'en';
        }
    });

    const toggleLanguage = () => {
        setLang((prev) => {
            const next = prev === 'en' ? 'ml' : 'en';
            try {
                localStorage.setItem(LANG_KEY, next);
            } catch (e) {}
            return next;
        });
    };

    const t = (key) => translations[lang]?.[key] || translations.en[key] || key;

    return (
        <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) {
        return {
            lang: 'en',
            toggleLanguage: () => {},
            t: (key) => translations.en[key] || key,
        };
    }
    return ctx;
};
