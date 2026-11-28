import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaMagic, FaCalendarCheck, FaRedo, FaArrowRight } from 'react-icons/fa';
import { services } from '../data/services';
import { useBooking } from '../context/BookingContext';
import { useLanguage } from '../context/LanguageContext';

const QUESTIONS = [
    {
        id: 'goal',
        question: 'What would you like to focus on today?',
        options: [
            { value: 'hair_smooth', label: 'Smooth, Frizz-Free Silky Hair' },
            { value: 'hair_style', label: 'Trendy Haircut or Hair Colour' },
            { value: 'skin_glow', label: 'Bright, Glowing Facial Skin' },
            { value: 'bridal', label: 'Bridal / Wedding Makeover' },
        ],
    },
    {
        id: 'budget',
        question: 'Preferred budget range?',
        options: [
            { value: 'value', label: 'Budget Friendly (Under ₹1,500)' },
            { value: 'mid', label: 'Signature Salon (₹1,500 – ₹4,500)' },
            { value: 'luxury', label: 'Premium / Bridal Luxury (₹4,500+)' },
        ],
    },
    {
        id: 'time',
        question: 'How much time do you have?',
        options: [
            { value: 'quick', label: 'Quick Visit (30 – 60 mins)' },
            { value: 'session', label: 'Relaxing Session (1 – 3 hours)' },
        ],
    },
];

const RECOMMENDATION_MAP = {
    hair_smooth: {
        value: 'hair-spa-nourishing',
        mid: 'keratin-treatment',
        luxury: 'hair-smoothening',
        fallbackId: 'keratin-treatment',
        tip: 'Ideal for Kanhangad humidity — locks in shine and controls frizz for weeks.',
    },
    hair_style: {
        value: 'layer-cut',
        mid: 'balayage-hair-colour',
        luxury: 'hair-color',
        fallbackId: 'layer-cut',
        tip: 'Tailored by our senior stylists to flatter your face shape and hair volume.',
    },
    skin_glow: {
        value: 'gold-facial',
        mid: 'o3-gold-facial',
        luxury: 'o3-gold-facial',
        fallbackId: 'o3-gold-facial',
        tip: 'Removes tan, brightens dullness, and gives an instant glass-skin radiance.',
    },
    bridal: {
        value: 'bridal-trial-makeup',
        mid: 'engagement-makeup',
        luxury: 'kerala-bridal-makeup',
        fallbackId: 'kerala-bridal-makeup',
        tip: 'Long-lasting sweat-proof HD & Airbrush finish crafted for Kerala weddings.',
    },
};

const TreatmentQuiz = () => {
    const { openBooking } = useBooking();
    const { t } = useLanguage();
    const [step, setStep] = useState(0);
    const [answers, setAnswers] = useState({});

    const handleSelect = (qId, value) => {
        const next = { ...answers, [qId]: value };
        setAnswers(next);
        if (step < QUESTIONS.length - 1) {
            setStep(step + 1);
        } else {
            setStep(QUESTIONS.length);
        }
    };

    const resetQuiz = () => {
        setAnswers({});
        setStep(0);
    };

    const recConfig = RECOMMENDATION_MAP[answers.goal] || RECOMMENDATION_MAP.hair_smooth;
    const targetId = recConfig[answers.budget] || recConfig.fallbackId;
    const matchedService =
        services.find((s) => s.id === targetId) ||
        services.find((s) => s.id === recConfig.fallbackId) ||
        services[0];

    return (
        <section className="section-padding bg-[#FAF8F5] border-y border-[#E8D9C5]">
            <div className="container-custom px-4 sm:px-6 max-w-4xl mx-auto">
                <div className="bg-white rounded-3xl p-6 sm:p-9 border border-[#E8D9C5] shadow-sm">
                    <div className="text-center mb-6">
                        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-black uppercase tracking-wider text-amber-800 bg-amber-100 px-3 py-1 rounded-full mb-2">
                            <FaMagic size={11} /> 30-Second Salon Finder
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-gray-950">
                            {t('quizTitle')}
                        </h2>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                            {t('quizSubtitle')}
                        </p>
                    </div>

                    {step < QUESTIONS.length ? (
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                                <span>Question {step + 1} of {QUESTIONS.length}</span>
                                <div className="flex gap-1.5">
                                    {QUESTIONS.map((q, i) => (
                                        <span
                                            key={q.id}
                                            className={`h-1.5 w-8 rounded-full ${
                                                i <= step ? 'bg-amber-600' : 'bg-gray-200'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>

                            <h3 className="text-lg sm:text-xl font-serif font-bold text-gray-900">
                                {QUESTIONS[step].question}
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {QUESTIONS[step].options.map((opt) => (
                                    <button
                                        key={opt.value}
                                        type="button"
                                        onClick={() => handleSelect(QUESTIONS[step].id, opt.value)}
                                        className="p-4 rounded-2xl border-2 border-amber-200/80 bg-[#FFFBF6] hover:bg-amber-50 hover:border-amber-500 text-left font-bold text-sm text-gray-900 transition active:scale-[0.98] flex items-center justify-between"
                                    >
                                        <span>{opt.label}</span>
                                        <FaArrowRight size={12} className="text-amber-700 shrink-0" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-gradient-to-br from-[#FFF9F2] to-amber-50/70 rounded-2xl p-5 sm:p-6 border border-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                            <div className="space-y-1.5">
                                <span className="text-[10px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                                    Recommended For You
                                </span>
                                <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-gray-950">
                                    {matchedService?.name}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-700 font-medium">
                                    {recConfig.tip}
                                </p>
                                <div className="text-sm font-black text-amber-900 pt-1">
                                    {matchedService?.price} • {matchedService?.duration}
                                </div>
                            </div>

                            <div className="flex flex-wrap sm:flex-col gap-2 w-full sm:w-auto shrink-0">
                                <button
                                    type="button"
                                    onClick={() => openBooking(matchedService)}
                                    className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                                >
                                    <FaCalendarCheck size={12} /> {t('bookNow')}
                                </button>
                                <div className="flex gap-2">
                                    <Link
                                        to={`/services/${matchedService?.id}`}
                                        className="px-4 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-gray-800 hover:bg-amber-50"
                                    >
                                        Details
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={resetQuiz}
                                        className="px-3 py-2 rounded-xl border border-gray-200 bg-white text-xs font-bold text-gray-600 hover:bg-gray-50 flex items-center gap-1"
                                    >
                                        <FaRedo size={10} /> Retake
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TreatmentQuiz;
