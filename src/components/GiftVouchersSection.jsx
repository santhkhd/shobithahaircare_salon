import React from 'react';
import { FaGift, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const VOUCHERS = [
    {
        amount: '₹1,000',
        title: 'Glow & Pamper Card',
        desc: 'Ideal for birthdays — valid on haircuts, spas, facials & threading.',
        badge: 'Popular Gift',
    },
    {
        amount: '₹2,500',
        title: 'Luxury Hair & Skin Card',
        desc: 'Great for anniversaries — valid on Keratin, O3+ Facials & Hair Colour.',
        badge: 'Best Value',
    },
    {
        amount: '₹5,000',
        title: 'Royal Bridal Gift Card',
        desc: 'Premium wedding gift — valid on all Bridal & Pre-Bridal packages.',
        badge: 'Wedding Special',
    },
];

const GiftVouchersSection = () => {
    const { t } = useLanguage();

    const requestVoucher = (voucher) => {
        const msg = `Hello Shobitha Haircare & Bridal Studio! 🎁
I would like to purchase a *Digital Salon Gift Voucher*:
• *Card:* ${voucher.title}
• *Value:* ${voucher.amount}

Please share UPI / payment details and the digital gift card! 🙏💛`;
        window.open(`https://wa.me/918075340778?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    };

    return (
        <section className="section-padding bg-white border-b border-[#E8D9C5]">
            <div className="container-custom px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-8">
                    <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black uppercase tracking-wider text-[#4A0A16] bg-amber-100 px-3 py-1 rounded-full mb-2">
                        <FaGift size={11} className="text-amber-700" /> Gift a Salon Day
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-gray-950">
                        {t('giftTitle')}
                    </h2>
                    <p className="text-xs sm:text-base text-gray-600 mt-1.5">
                        {t('giftSubtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                    {VOUCHERS.map((v) => (
                        <div
                            key={v.amount}
                            className="rounded-3xl p-6 bg-gradient-to-br from-[#4A0A16] via-[#5D1020] to-[#3B0711] text-white shadow-md border border-amber-400/30 flex flex-col justify-between gap-5"
                        >
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-3">
                                    <span className="text-[10px] font-black uppercase tracking-wider bg-amber-300 text-[#4A0A16] px-2.5 py-0.5 rounded-full">
                                        {v.badge}
                                    </span>
                                    <FaGift className="text-amber-300" size={18} />
                                </div>
                                <div className="text-3xl sm:text-4xl font-black text-amber-300 mb-1">
                                    {v.amount}
                                </div>
                                <h3 className="text-lg font-serif font-bold text-white mb-1">
                                    {v.title}
                                </h3>
                                <p className="text-xs text-amber-100/85 leading-relaxed">
                                    {v.desc}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => requestVoucher(v)}
                                className="w-full py-2.5 px-4 rounded-xl bg-amber-300 hover:bg-amber-200 text-[#4A0A16] font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition active:scale-95"
                            >
                                <FaWhatsapp size={15} />
                                <span>Order Gift Card on WhatsApp</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GiftVouchersSection;
