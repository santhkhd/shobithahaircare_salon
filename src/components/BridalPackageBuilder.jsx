import React, { useState } from 'react';
import { FaCalendarAlt, FaCheck, FaCrown, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const BRIDAL_ADDONS = [
    { id: 'muhurtham-hd', label: 'Kerala Muhurtham HD Bridal Makeup', price: 15000, tag: 'Signature' },
    { id: 'saree-draping', label: 'Kasavu / Silk Saree Draping & Jewellery Setting', price: 2500, tag: 'Traditional' },
    { id: 'bridal-hair', label: 'Bridal Hair Styling & Fresh Jasmine Flowers', price: 2500, tag: 'Hair' },
    { id: 'bridal-mehndi', label: 'Full-Hand Bridal Organic Mehndi', price: 4000, tag: 'Mehndi' },
    { id: 'pre-bridal-facial', label: 'Pre-Bridal O3+ Gold Glow Facial + Cleanup', price: 3500, tag: 'Skincare' },
    { id: 'trial-makeup', label: 'Pre-Wedding Trial Makeup Session', price: 2500, tag: 'Trial' },
    { id: 'reception-look', label: 'Evening Reception / Engagement Makeover', price: 10000, tag: 'Reception' },
];

const BridalPackageBuilder = () => {
    const { t } = useLanguage();
    const [selectedIds, setSelectedIds] = useState(['muhurtham-hd', 'saree-draping', 'bridal-hair']);
    const [weddingDate, setWeddingDate] = useState('');
    const [brideName, setBrideName] = useState('');

    const toggleAddon = (id) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const selectedItems = BRIDAL_ADDONS.filter((a) => selectedIds.includes(a.id));
    const totalEstimate = selectedItems.reduce((sum, item) => sum + item.price, 0);

    const handleSendWhatsApp = () => {
        const itemsText = selectedItems.length
            ? selectedItems.map((i, idx) => `${idx + 1}. ${i.label} (₹${i.price.toLocaleString('en-IN')})`).join('\n')
            : 'Custom Bridal Consultation';

        const msg = `*Shobitha Bridal Studio — Custom Package & Date Check* 👰✨
--------------------------------------
👤 *Bride Name:* ${brideName.trim() || 'Bride-to-be'}
📅 *Muhurtham / Event Date:* ${weddingDate || 'To be decided'}
--------------------------------------
*Selected Bridal Services:*
${itemsText}
--------------------------------------
💰 *Estimated Package Total:* ₹${totalEstimate.toLocaleString('en-IN')}

Please confirm if this date is available and share your best bridal combo offer! 🙏💛`;

        window.open(`https://wa.me/918075340778?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    };

    const todayStr = new Date().toISOString().split('T')[0];

    return (
        <section className="my-8 sm:my-12 bg-gradient-to-br from-[#FFFBF6] via-white to-[#FAF2E6] rounded-3xl p-5 sm:p-8 border-2 border-amber-300/80 shadow-md">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 mb-5 border-b border-amber-200/80">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-2">
                        <FaCrown size={11} /> Custom Bridal Builder & Date Checker
                    </span>
                    <h2 className="text-xl sm:text-3xl font-serif font-extrabold text-gray-950">
                        {t('bridalCustomizerTitle')}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 mt-1">
                        {t('bridalCustomizerSubtitle')}
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 cols: Interactive Checklist */}
                <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {BRIDAL_ADDONS.map((addon) => {
                        const checked = selectedIds.includes(addon.id);
                        return (
                            <button
                                key={addon.id}
                                type="button"
                                onClick={() => toggleAddon(addon.id)}
                                className={`text-left p-3.5 rounded-2xl border-2 transition-all flex items-start gap-3 active:scale-[0.99] ${
                                    checked
                                        ? 'border-amber-500 bg-amber-50/70 shadow-xs'
                                        : 'border-gray-200 bg-white hover:border-amber-200'
                                }`}
                            >
                                <span
                                    className={`w-5 h-5 mt-0.5 rounded-md flex items-center justify-center shrink-0 border transition ${
                                        checked
                                            ? 'bg-amber-700 border-amber-700 text-white'
                                            : 'bg-white border-gray-300 text-transparent'
                                    }`}
                                >
                                    <FaCheck size={10} />
                                </span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[10px] font-black uppercase tracking-wider text-amber-800">
                                            {addon.tag}
                                        </span>
                                        <span className="text-xs sm:text-sm font-black text-gray-950">
                                            ₹{addon.price.toLocaleString('en-IN')}
                                        </span>
                                    </div>
                                    <div className="text-xs sm:text-sm font-bold text-gray-900 mt-0.5 leading-snug">
                                        {addon.label}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Right col: Muhurtham Date Picker & Instant WhatsApp Summary */}
                <div className="bg-white rounded-2xl p-5 border border-amber-200 shadow-sm flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                        <div>
                            <label className="block text-xs font-extrabold text-gray-800 mb-1">
                                Bride Name (Optional)
                            </label>
                            <input
                                type="text"
                                value={brideName}
                                onChange={(e) => setBrideName(e.target.value)}
                                placeholder="e.g. Anjali / Athira"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-extrabold text-gray-800 mb-1 flex items-center gap-1.5">
                                <FaCalendarAlt className="text-amber-700" size={12} />
                                {t('checkDateLabel')}
                            </label>
                            <input
                                type="date"
                                min={todayStr}
                                value={weddingDate}
                                onChange={(e) => setWeddingDate(e.target.value)}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-amber-300 bg-amber-50/40 text-sm font-bold text-gray-900 focus:ring-2 focus:ring-amber-500 outline-none"
                            />
                            {weddingDate && (
                                <p className="text-[11px] text-emerald-700 font-bold mt-1">
                                    ✓ Date selected — tap below to confirm slot availability!
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="pt-3 border-t border-gray-100 space-y-3">
                        <div className="flex items-baseline justify-between">
                            <span className="text-xs font-bold text-gray-600">
                                Selected ({selectedItems.length})
                            </span>
                            <span className="text-2xl font-black text-[#4A0A16]">
                                ₹{totalEstimate.toLocaleString('en-IN')}
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={handleSendWhatsApp}
                            className="w-full py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition active:scale-95"
                        >
                            <FaWhatsapp size={17} />
                            <span>{t('sendBridalQuote')}</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BridalPackageBuilder;
