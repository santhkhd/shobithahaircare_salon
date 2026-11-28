import React, { useEffect, useState } from 'react';
import { FaDownload, FaTimes } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const PwaInstallBanner = () => {
    const { t } = useLanguage();
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [dismissed, setDismissed] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };
        window.addEventListener('beforeinstallprompt', handler);
        return () => window.removeEventListener('beforeinstallprompt', handler);
    }, []);

    if (!deferredPrompt || dismissed) return null;

    const handleInstall = async () => {
        try {
            deferredPrompt.prompt();
            await deferredPrompt.userChoice;
        } catch (e) {}
        setDeferredPrompt(null);
    };

    return (
        <div className="fixed bottom-20 lg:bottom-6 left-4 z-40 max-w-xs bg-[#4A0A16] text-white px-3.5 py-2.5 rounded-2xl shadow-2xl border border-amber-300/60 flex items-center gap-2.5">
            <button
                type="button"
                onClick={handleInstall}
                className="flex items-center gap-2 text-xs font-extrabold text-amber-300 hover:text-white transition"
            >
                <FaDownload size={12} />
                <span>{t('installApp')} — Shobitha Salon</span>
            </button>
            <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss install prompt"
                className="text-white/70 hover:text-white p-1"
            >
                <FaTimes size={11} />
            </button>
        </div>
    );
};

export default PwaInstallBanner;
