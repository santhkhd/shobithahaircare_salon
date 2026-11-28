import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { bridalPackages } from '../data/services';
import { useBooking } from '../context/BookingContext';
import { Link } from 'react-router-dom';
import { 
    FaMedal, FaUsers, FaShieldAlt, FaGem, FaPaintBrush, 
    FaSpa, FaMagic, FaCrown, FaCheck, FaStar, 
    FaCalendarCheck, FaArrowRight, FaChevronLeft, FaChevronRight 
} from 'react-icons/fa';
import Logo from '../components/Logo';
import { useSiteSettings } from '../context/SiteSettingsContext';
import BridalPackageBuilder from '../components/BridalPackageBuilder';

// High-resolution image assets
import bridalHeroBride from '../assets/images/bridal-hero-purple-saree.jpg';
import bridalBannerBride from '../assets/images/bridal-banner-bride.jpg';
import bridalHairstyle from '../assets/images/bridal-hairstyle.jpg';
import bridalEngagementLook from '../assets/images/bridal-engagement-look.jpg';
import bridalReceptionLook from '../assets/images/bridal-reception-look.jpg';
import bridalGiftBoxes from '../assets/images/bridal-gift-boxes.jpg';

const bridalSlides = [
    {
        eyebrow: 'SIGNATURE BRIDAL MAKEOVERS',
        titleLine1: 'The Bridal',
        titleHighlight: 'Studio',
        quote: 'Every bride has a dream. We make sure you step into your forever looking',
        quoteBold: 'breathtakingly divine.',
        cta: 'Book Bridal Makeover',
        serviceName: 'Bridal Makeover Package',
        image: bridalHeroBride,
        alt: 'Signature Bridal Studio Model'
    },
    {
        eyebrow: 'TRADITIONAL KERALA MUHURTHAM',
        titleLine1: 'Kerala Bridal',
        titleHighlight: 'Elegance',
        quote: 'Sweat-proof HD & Airbrush finish tailored for classic Kasavu sarees and',
        quoteBold: 'temple gold jewellery.',
        cta: 'Book Muhurtham Look',
        serviceName: 'Kerala Muhurtham Bridal Makeup',
        image: bridalBannerBride,
        alt: 'Kerala Muhurtham Bride'
    },
    {
        eyebrow: 'ENGAGEMENT & RECEPTION',
        titleLine1: 'Reception',
        titleHighlight: 'Radiance',
        quote: 'Soft-glam evening artistry, luminous skin prep, and custom hair styling',
        quoteBold: 'made to shine in every photo.',
        cta: 'Book Reception Makeover',
        serviceName: 'Reception Bridal Makeup',
        image: bridalReceptionLook,
        alt: 'Reception Bridal Look'
    }
];

const Bridal = () => {
    const { openBooking } = useBooking();
    const { brandingSettings } = useSiteSettings();
    const showWatermarkLogo = Boolean(brandingSettings?.showWatermarkLogo);
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % bridalSlides.length);
        }, 4500);
        return () => clearInterval(timer);
    }, [isPaused]);

    const currentHero = bridalSlides[activeSlide];
    const prevSlide = () => setActiveSlide((prev) => (prev - 1 + bridalSlides.length) % bridalSlides.length);
    const nextSlide = () => setActiveSlide((prev) => (prev + 1) % bridalSlides.length);

    useEffect(() => {
        document.title = "The Bridal Studio | Signature Bridal Makeovers | Shobitha Haircare Kanhangad";
    }, []);

    // 4 Featured Bridal Services matching the horizontal cards row
    const featuredBridalServices = [
        {
            id: 'bridal-makeup',
            title: 'Bridal Makeup',
            badge: 'Bridal Makeup',
            image: bridalBannerBride
        },
        {
            id: 'bridal-hairstyle',
            title: 'Bridal Hairstyle',
            badge: 'Bridal Hairstyle',
            image: bridalHairstyle
        },
        {
            id: 'bridal-engagement',
            title: 'Engagement Makeover',
            badge: 'Engagement',
            image: bridalEngagementLook
        },
        {
            id: 'bridal-reception',
            title: 'Reception Glam',
            badge: 'Reception',
            image: bridalReceptionLook
        }
    ];

    // Why Choose Features matching reference
    const whyChooseFeatures = [
        {
            icon: FaGem,
            title: 'Premium Makeup Products'
        },
        {
            icon: FaPaintBrush,
            title: 'HD & Long-Lasting'
        },
        {
            icon: FaSpa,
            title: 'Traditional & Modern Looks'
        },
        {
            icon: FaMagic,
            title: 'Personalized Bridal Styling'
        }
    ];

    return (
        <div className="bg-[#FAF9F5] min-h-screen pb-20">

            {/* 1. HERO CAROUSEL - REGAL BURGUNDY / CRIMSON BRIDAL STUDIO HERO */}
            <section
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="bg-gradient-to-r from-[#4A0A16] via-[#5C101F] to-[#3B0710] rounded-b-3xl sm:rounded-b-[40px] relative overflow-hidden shadow-xl text-white pt-32 sm:pt-36 pb-10 sm:pb-12 select-none"
            >
                <div className="container-custom px-4 sm:px-8 md:px-12 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-6 md:gap-8">
                        {/* Left-side typography and CTA */}
                        <div className="md:col-span-7 flex flex-col justify-center">
                            <div className="flex items-center gap-2 mb-2.5">
                                <span className="text-[#E6B860] font-black uppercase tracking-[0.18em] text-[10px] sm:text-xs">
                                    {currentHero.eyebrow}
                                </span>
                                <span className="w-6 sm:w-10 h-[1.5px] bg-[#E6B860]/80"></span>
                            </div>

                            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold leading-[1.12] tracking-tight">
                                {currentHero.titleLine1} <br />
                                <span className="text-[#E6B860] font-serif">{currentHero.titleHighlight}</span>
                            </h1>

                            <p className="italic text-amber-100/90 text-xs sm:text-sm font-light leading-relaxed my-3 sm:my-4 max-w-md">
                                "{currentHero.quote}{' '}
                                <strong className="font-bold text-white not-italic">{currentHero.quoteBold}</strong>"
                            </p>

                            <div className="mt-1">
                                <button
                                    type="button"
                                    onClick={() => openBooking({ name: currentHero.serviceName, category: 'Bridal' })}
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#B97A1E] via-[#A86B14] to-[#8E580B] hover:from-[#A86E18] hover:to-[#7E4C07] text-white font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all w-fit"
                                >
                                    <FaCalendarCheck size={12} />
                                    <span>{currentHero.cta}</span>
                                    <FaArrowRight size={10} />
                                </button>
                            </div>
                        </div>

                        {/* Right-side neatly framed portrait (never crops face/forehead) */}
                        <div className="md:col-span-5 flex justify-center md:justify-end">
                            <div className="relative w-56 sm:w-64 md:w-72 aspect-[4/4.3] rounded-3xl overflow-hidden border-2 border-[#E6B860]/50 shadow-2xl bg-[#3B0710]">
                                <img
                                    key={activeSlide}
                                    src={currentHero.image}
                                    alt={currentHero.alt}
                                    className="w-full h-full object-cover object-[center_15%] transition-opacity duration-500"
                                    loading="eager"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#3B0710]/40 via-transparent to-transparent pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Left / Right Carousel Arrows */}
                <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous bridal slide"
                    className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition z-20 active:scale-90"
                >
                    <FaChevronLeft size={12} />
                </button>
                <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next bridal slide"
                    className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 text-white flex items-center justify-center transition z-20 active:scale-90"
                >
                    <FaChevronRight size={12} />
                </button>

                {/* Interactive Pagination Dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                    {bridalSlides.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveSlide(idx)}
                            aria-label={`Go to bridal slide ${idx + 1}`}
                            className={`transition-all duration-300 rounded-full cursor-pointer ${
                                activeSlide === idx
                                    ? 'w-6 h-2.5 bg-[#E6B860] ring-2 ring-white/80'
                                    : 'w-2.5 h-2.5 bg-white/60 hover:bg-white'
                            }`}
                        />
                    ))}
                </div>
            </section>

            <div className="container-custom px-4 sm:px-6">

                {/* 2. STATS / TRUST BADGES STRIP */}
                <div className="bg-white rounded-2xl sm:rounded-3xl border border-amber-200/80 shadow-xs p-3 sm:p-4 my-5 sm:my-6">
                    <div className="grid grid-cols-3 divide-x divide-gray-100 text-center">
                        {/* 10+ Years Experience */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-1">
                            <FaMedal className="text-amber-600 text-lg sm:text-xl shrink-0" />
                            <div className="text-center sm:text-left">
                                <div className="font-extrabold text-gray-950 text-xs sm:text-sm leading-tight">10+ Years</div>
                                <div className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-tight">Experience</div>
                            </div>
                        </div>

                        {/* 500+ Happy Brides */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-1">
                            <FaUsers className="text-amber-600 text-lg sm:text-xl shrink-0" />
                            <div className="text-center sm:text-left">
                                <div className="font-extrabold text-gray-950 text-xs sm:text-sm leading-tight">500+</div>
                                <div className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-tight">Happy Brides</div>
                            </div>
                        </div>

                        {/* Certified Bridal Experts */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 px-1">
                            <FaShieldAlt className="text-amber-600 text-lg sm:text-xl shrink-0" />
                            <div className="text-center sm:text-left">
                                <div className="font-extrabold text-gray-950 text-xs sm:text-sm leading-tight">Certified</div>
                                <div className="text-[10px] sm:text-xs text-gray-500 font-semibold leading-tight">Bridal Experts</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. OUR BRIDAL SERVICES - HORIZONTAL CARDS */}
                <div className="mb-6 sm:mb-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-3.5 pt-1">
                        <div className="flex items-center gap-2">
                            <span className="w-1.5 h-5 bg-amber-600 rounded-full inline-block"></span>
                            <h2 className="font-serif font-extrabold text-gray-950 text-base sm:text-xl leading-tight">
                                Our Bridal Services
                            </h2>
                        </div>
                        <Link
                            to="/services"
                            className="text-amber-700 hover:text-amber-800 text-xs font-bold flex items-center gap-1"
                        >
                            <span>View All</span>
                            <FaArrowRight size={10} />
                        </Link>
                    </div>

                    {/* 4 Cards Grid / Horizontal Scroll on mobile */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
                        {featuredBridalServices.map((srv) => (
                            <div
                                key={srv.id}
                                onClick={() => openBooking({ name: srv.title, category: 'Bridal' })}
                                className="rounded-2xl sm:rounded-3xl overflow-hidden relative aspect-[3/4] border border-amber-200/70 shadow-xs group cursor-pointer bg-stone-100 transition-all duration-300 hover:shadow-md"
                            >
                                <img
                                    src={srv.image}
                                    alt={srv.title}
                                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                                {/* Official Logo Watermark Overlay - Micro Compact Size */}
                                {showWatermarkLogo && (
                                    <div className="absolute top-1.5 left-1.5 z-10 bg-black/40 backdrop-blur-xs px-1.5 py-0.5 rounded-lg border border-amber-300/20 shadow-2xs pointer-events-none opacity-65">
                                        <Logo variant="gold" size="micro" showSwoop={true} align="left" />
                                    </div>
                                )}

                                {/* Deep Burgundy Bottom Badge */}
                                <div className="absolute bottom-2 left-2 right-2 z-10">
                                    <div className="w-full py-1.5 px-2 rounded-xl bg-[#6B1824]/95 backdrop-blur-xs text-white text-[10.5px] sm:text-xs font-bold flex items-center justify-center gap-1 shadow-md border border-white/10 text-center truncate">
                                        <FaCrown size={10} className="text-amber-300 shrink-0" />
                                        <span className="truncate">{srv.badge}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 4. BRIDAL PACKAGES PROMO BANNER CARD */}
                <div className="bg-gradient-to-r from-[#FFFDF9] via-[#FAF3E8] to-[#F5ECE0] rounded-2xl sm:rounded-3xl border border-amber-200/80 shadow-xs p-3.5 sm:p-5 flex items-center gap-3 sm:gap-6 my-6 relative overflow-hidden">
                    {/* Gift Boxes Graphic on Left */}
                    <img
                        src={bridalGiftBoxes}
                        alt="Bridal Packages Gift"
                        className="w-20 sm:w-28 h-auto object-contain shrink-0 drop-shadow-xs"
                    />

                    {/* Promo Info */}
                    <div className="flex-1 min-w-0 z-10">
                        <h3 className="text-[#7D1B2D] font-serif font-extrabold text-base sm:text-xl leading-tight">
                            Bridal Packages
                        </h3>
                        <p className="text-[11px] sm:text-xs text-gray-700 font-medium my-1 leading-snug">
                            Customizable bridal packages for Wedding, Engagement & Reception.
                        </p>
                        <a
                            href="#packages-section"
                            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white font-bold text-xs shadow-xs active:scale-95 transition-all w-fit mt-1"
                        >
                            <span>View Packages</span>
                            <FaArrowRight size={9} />
                        </a>
                    </div>

                    {/* Subtle Golden Floral Line Art in Background */}
                    <div className="absolute right-2 bottom-1 opacity-15 pointer-events-none">
                        <svg width="120" height="90" viewBox="0 0 120 90" fill="none" stroke="#A46E19" strokeWidth="1.2">
                            <path d="M120 90 C100 60, 80 40, 50 40 C30 40, 20 60, 10 90"/>
                            <path d="M50 40 C60 20, 80 10, 100 15 C85 30, 70 35, 50 40"/>
                            <circle cx="100" cy="15" r="4" fill="#A46E19"/>
                        </svg>
                    </div>
                </div>

                {/* 4B. WEDDING STORE & MARRIAGE ITEMS MASTER CHECKLIST BANNER */}
                <div className="bg-gradient-to-r from-[#4A0A16] via-[#5C101F] to-[#4A0A16] text-white rounded-2xl sm:rounded-3xl border border-[#7D1B2D] shadow-md p-4 sm:p-6 my-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex-1 text-center sm:text-left">
                        <span className="text-amber-400 font-extrabold uppercase tracking-wider text-[10px] sm:text-xs block mb-1">
                            FREE MASTER CHECKLIST & BRIDAL STORE
                        </span>
                        <h3 className="font-serif font-extrabold text-lg sm:text-2xl text-white leading-tight">
                            Complete Marriage Items & Saree Store
                        </h3>
                        <p className="text-xs sm:text-sm text-amber-100/90 mt-1 max-w-xl">
                            Pure Kanjivaram silk sarees, Solah Shringar (16 adornments), groom accessories, Vivah puja samagri, and trousseau trays all in one place.
                        </p>
                    </div>
                    <Link
                        to="/wedding-store"
                        className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#B97A1E] via-[#A86B14] to-[#8E580B] hover:from-[#A86B14] hover:to-[#7E4C07] text-white font-bold text-xs sm:text-sm shadow-md active:scale-95 transition-all whitespace-nowrap flex items-center gap-1.5"
                    >
                        <span>Open Wedding Checklist</span>
                        <FaArrowRight size={11} />
                    </Link>
                </div>

                {/* 4b. CUSTOM BRIDAL PACKAGE BUILDER & MUHURTHAM DATE CHECKER */}
                <BridalPackageBuilder />

                {/* 5. WHY CHOOSE SHOBITHA BRIDAL STUDIO? */}
                <div className="my-7 sm:my-10">
                    <h2 className="text-center font-serif font-extrabold text-gray-950 text-base sm:text-xl mb-4 sm:mb-6">
                        Why Choose Shobitha Bridal Studio?
                    </h2>

                    <div className="grid grid-cols-4 gap-2 sm:gap-4 text-center">
                        {whyChooseFeatures.map((feat, idx) => {
                            const IconComponent = feat.icon;
                            return (
                                <div key={idx} className="flex flex-col items-center">
                                    <div className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-amber-50/90 border border-amber-200 text-amber-700 flex items-center justify-center shadow-xs">
                                        <IconComponent className="text-base sm:text-lg text-amber-700" />
                                    </div>
                                    <h4 className="text-[10px] sm:text-xs font-bold text-gray-800 leading-tight mt-1.5 sm:mt-2 max-w-[90px] sm:max-w-none">
                                        {feat.title}
                                    </h4>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* 6. COMPLETE BRIDAL PACKAGES SECTION */}
                <section id="packages-section" className="pt-6 sm:pt-10">
                    <div className="text-center mb-6 sm:mb-8">
                        <span className="text-amber-800 font-extrabold tracking-wider uppercase text-[10px] sm:text-xs mb-1 block">
                            All-Inclusive Wedding Plans
                        </span>
                        <h2 className="text-xl sm:text-3xl font-serif font-bold text-gray-950">
                            Signature Wedding Packages
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                        {bridalPackages.map((pkg, idx) => (
                            <div
                                key={pkg.id || idx}
                                className={`bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-sm border transition-all duration-300 flex flex-col justify-between ${
                                    idx === 1
                                        ? 'border-amber-500 ring-2 ring-amber-400/30 shadow-md relative'
                                        : 'border-gray-200 hover:border-amber-200'
                                }`}
                            >
                                {idx === 1 && (
                                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-600 text-white text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full shadow-sm flex items-center gap-1">
                                        <FaStar size={9} /> Most Popular
                                    </span>
                                )}

                                <div>
                                    <h3 className="text-lg sm:text-xl font-serif font-extrabold text-gray-950 mb-1">
                                        {pkg.name}
                                    </h3>
                                    <p className="text-gray-600 text-xs font-medium mb-3">{pkg.description}</p>
                                    <div className="text-2xl sm:text-3xl font-extrabold text-amber-800 mb-4">
                                        {pkg.price}
                                    </div>

                                    <ul className="space-y-2 mb-6">
                                        {pkg.includes.map((item, i) => (
                                            <li key={i} className="text-gray-800 text-xs font-medium flex items-start gap-2">
                                                <FaCheck className="text-amber-700 text-[10px] mt-0.5 shrink-0" />
                                                <span className="leading-snug">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => openBooking({ name: pkg.name, category: 'Bridal' })}
                                    className={`w-full py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2 active:scale-95 ${
                                        idx === 1
                                            ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-sm'
                                            : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300 font-extrabold'
                                    }`}
                                >
                                    <FaCalendarCheck size={12} /> Book Package
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Bridal;
