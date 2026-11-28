import React, { useState, useEffect, useRef } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { FaPhoneAlt, FaWhatsapp, FaCalendarCheck, FaHeart, FaShoppingBag } from 'react-icons/fa';
import { useBooking } from '../context/BookingContext';
import { useCart } from '../context/CartContext';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { useLanguage } from '../context/LanguageContext';
import OfferBanner from './OfferBanner';
import Logo from './Logo';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [favoriteCount, setFavoriteCount] = useState(0);
    const { openBooking } = useBooking();
    const { cartCount, openCart } = useCart();
    const { pageVisibility, salonStatus, brandingSettings } = useSiteSettings();
    const { lang, toggleLanguage, t } = useLanguage();
    const showNavbarLogo = brandingSettings?.showNavbarLogo !== false;
    const location = useLocation();
    const navigate = useNavigate();

    // Listen to favorite count changes across all tabs and components
    useEffect(() => {
        const updateFavCount = () => {
            try {
                const saved = JSON.parse(localStorage.getItem('shobitha_favorites') || '{}');
                const count = Object.values(saved).filter(Boolean).length;
                setFavoriteCount(count);
            } catch (e) {}
        };
        updateFavCount();
        window.addEventListener('favorites_updated', updateFavCount);
        window.addEventListener('storage', updateFavCount);
        return () => {
            window.removeEventListener('favorites_updated', updateFavCount);
            window.removeEventListener('storage', updateFavCount);
        };
    }, []);

    // Secret Admin Shortcut: Triple-tap the logo to open Admin panel
    const tapTimeoutRef = useRef(null);
    const [tapCount, setTapCount] = useState(0);

    const handleLogoClick = (e) => {
        setTapCount(prev => {
            const next = prev + 1;
            if (next >= 3) {
                e.preventDefault();
                navigate('/admin');
                return 0;
            }
            return next;
        });
        clearTimeout(tapTimeoutRef.current);
        tapTimeoutRef.current = setTimeout(() => setTapCount(0), 1200);
    };

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 15);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Do not render Navbar on Admin or Price Editor pages
    const lowerPath = (location.pathname || '').toLowerCase();
    const lowerHash = (typeof window !== 'undefined' ? (window.location.hash || '').toLowerCase() : '');
    if (lowerPath.includes('admin') || lowerPath.includes('price-editor') || lowerHash.includes('admin') || lowerHash.includes('price-editor')) {
        return null;
    }

    const allNavLinks = [
        { name: t('navHome'), path: '/', visible: true },
        { name: t('navServices'), path: '/services', visible: true },
        { name: t('navBridal'), path: '/bridal', visible: pageVisibility.bridal },
        { name: t('navStore'), path: '/wedding-store', visible: pageVisibility.store },
        { name: t('navGallery'), path: '/gallery', visible: pageVisibility.gallery },
        { name: t('navPricing'), path: '/pricing', visible: pageVisibility.pricing },
        { name: t('navReviews'), path: '/reviews', visible: pageVisibility.reviews },
        { name: t('navBlog'), path: '/blog', visible: pageVisibility.blog },
        { name: t('navContact'), path: '/contact', visible: pageVisibility.contact },
    ];
    const navLinks = allNavLinks.filter(l => l.visible);

    return (
        <header
            className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-200/80 ${
                scrolled ? 'shadow-md' : 'shadow-xs'
            }`}
        >
            <OfferBanner />
            <div className={`container-custom flex justify-between items-center transition-all duration-300 px-3.5 sm:px-6 ${
                scrolled ? 'py-2' : 'py-2.5 sm:py-3'
            }`}>
                {/* Official Salon Calligraphy Logo (Triple-tap secretly opens Admin) */}
                {showNavbarLogo ? (
                    <Link to="/" onClick={handleLogoClick} className="group select-none py-1 block shrink-0" title="Shobitha Haircare & Bridal Makeup Studio">
                        <Logo variant="dark" size="sm" align="left" showSwoop={true} />
                    </Link>
                ) : (
                    <Link to="/" onClick={handleLogoClick} className="group select-none py-1 flex items-center gap-2 shrink-0" title="Shobitha Haircare & Bridal Makeup Studio">
                        <span className="font-serif font-black text-xl sm:text-2xl text-[#4A0A16] tracking-tight">
                            Shobitha
                        </span>
                    </Link>
                )}

                {/* Desktop Nav - Neatly aligned & spaced */}
                <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) =>
                                `whitespace-nowrap relative text-[13px] xl:text-sm font-bold tracking-tight xl:tracking-normal transition-colors py-1 ${
                                    isActive
                                        ? 'text-primary-dark font-extrabold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary-dark after:rounded-full'
                                        : 'text-gray-800 hover:text-primary-dark'
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    {/* Favorite Heart Link on Top after Contact Menu */}
                    <NavLink
                        to="/services?category=Favorites"
                        className={({ isActive }) =>
                            `whitespace-nowrap relative text-[13px] xl:text-sm font-bold tracking-tight xl:tracking-normal transition-all py-1 flex items-center gap-1.5 ${
                                isActive
                                    ? 'text-rose-600 font-extrabold after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-rose-600 after:rounded-full'
                                    : 'text-gray-800 hover:text-rose-600'
                            }`
                        }
                        title="Your Saved Favorites"
                    >
                        <FaHeart className="text-rose-500" size={13} />
                        <span>Favorites</span>
                        {favoriteCount > 0 && (
                            <span className="bg-rose-500 text-white font-black text-[9.5px] px-1.5 py-0.5 rounded-full leading-none shadow-xs">
                                {favoriteCount}
                            </span>
                        )}
                    </NavLink>
                </nav>

                {/* Desktop Action Buttons */}
                <div className="hidden lg:flex items-center gap-2 xl:gap-3 shrink-0">
                    {/* EN / മലയാളം Toggle */}
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="px-2.5 py-1 rounded-full border border-amber-300 bg-amber-50 hover:bg-amber-100 text-[#4A0A16] text-[11px] font-black transition active:scale-95"
                        title="Switch English / Malayalam"
                    >
                        {lang === 'en' ? 'മലയാളം' : 'EN'}
                    </button>

                    {/* Cart Drawer Trigger */}
                    <button
                        onClick={openCart}
                        className="relative p-2 text-gray-700 hover:text-[#4A0A16] hover:bg-amber-50 rounded-full transition active:scale-95"
                        title="View Cart"
                        aria-label="Shopping Cart"
                    >
                        <FaShoppingBag size={16} />
                        {cartCount > 0 && (
                            <span className="absolute -top-0.5 -right-0.5 bg-[#4A0A16] text-amber-300 font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs border-2 border-white">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    <a
                        href="tel:+918075340778"
                        className="p-2 text-gray-700 hover:text-primary-dark hover:bg-amber-50 rounded-full transition-colors"
                        title="Call Salon"
                    >
                        <FaPhoneAlt size={15} />
                    </a>

                    <button
                        onClick={() => openBooking()}
                        className="btn-primary py-2 px-4 xl:px-5 text-xs xl:text-sm font-black flex items-center gap-1.5 shadow-sm active:scale-95 transition whitespace-nowrap"
                    >
                        <FaCalendarCheck size={12} /> <span>Book Now</span>
                    </button>
                </div>

                {/* Mobile Right Icons: Language + Cart + Favorite Heart + Circular Gold Phone + Hamburger */}
                <div className="flex items-center gap-2 lg:hidden">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="px-2 py-1 rounded-full border border-amber-300 bg-amber-50 text-[#4A0A16] text-[10px] font-black active:scale-95 transition"
                        aria-label="Switch Language"
                    >
                        {lang === 'en' ? 'മല' : 'EN'}
                    </button>

                    {/* Mobile Cart Button */}
                    <button
                        onClick={openCart}
                        className="relative w-9 h-9 rounded-full border border-amber-200 text-[#4A0A16] flex items-center justify-center hover:bg-amber-50 active:scale-95 transition-all shadow-xs"
                        aria-label="Shopping Cart"
                        title="Shopping Cart"
                    >
                        <FaShoppingBag size={13} className="text-[#8E580B]" />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-[#4A0A16] text-amber-300 font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs border border-white">
                                {cartCount}
                            </span>
                        )}
                    </button>

                    {/* Mobile Favorite Heart Button */}
                    <Link
                        to="/services?category=Favorites"
                        className="relative w-9 h-9 rounded-full border border-rose-200 text-rose-500 flex items-center justify-center hover:bg-rose-50 active:scale-95 transition-all shadow-xs"
                        aria-label="Saved Favorites"
                        title="Saved Favorites"
                    >
                        <FaHeart size={14} className="text-rose-500" />
                        {favoriteCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-rose-600 text-white font-black text-[9px] w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                                {favoriteCount}
                            </span>
                        )}
                    </Link>

                    {/* Circular Gold Phone Button */}
                    <a
                        href="tel:+918075340778"
                        className="w-9 h-9 rounded-full border border-amber-500/70 text-amber-700 flex items-center justify-center hover:bg-amber-50 active:scale-95 transition-all shadow-xs"
                        aria-label="Call Studio"
                        title="Call Salon"
                    >
                        <FaPhoneAlt size={13} />
                    </a>

                    {/* Hamburger Button with 3 horizontal lines */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-9 h-9 flex flex-col justify-center items-center gap-1.5 p-1 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none"
                        aria-label="Toggle Navigation Menu"
                    >
                        <span className={`w-5 h-0.5 bg-gray-900 rounded-full transition-transform duration-300 ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`w-5 h-0.5 bg-gray-900 rounded-full transition-opacity duration-300 ${isOpen ? 'opacity-0' : ''}`} />
                        <span className={`w-5 h-0.5 bg-gray-900 rounded-full transition-transform duration-300 ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </button>
                </div>
            </div>

            {/* Mobile Drawer Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-x-0 top-full bg-black/60 backdrop-blur-sm z-50 lg:hidden shadow-2xl"
                    style={{ height: 'calc(100vh - 100%)' }}
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="bg-white border-b border-amber-200/80 shadow-2xl p-5 flex flex-col gap-3 max-h-[80vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <nav className="flex flex-col divide-y divide-gray-100">
                            {navLinks.map((link) => (
                                <NavLink
                                    key={link.name}
                                    to={link.path}
                                    className={({ isActive }) =>
                                        `py-3 text-sm font-bold flex items-center justify-between transition-colors ${
                                            isActive
                                                ? 'text-primary-dark font-extrabold bg-primary-50/60 px-3 rounded-xl'
                                                : 'text-gray-900 hover:text-primary-dark px-1'
                                        }`
                                    }
                                >
                                    <span>{link.name}</span>
                                    <span className="text-xs text-gray-400">&rarr;</span>
                                </NavLink>
                            ))}

                            {/* Mobile Drawer Favorites Link after Contact */}
                            <NavLink
                                to="/services?category=Favorites"
                                className={({ isActive }) =>
                                    `py-3 text-sm font-bold flex items-center justify-between transition-colors ${
                                        isActive
                                            ? 'text-rose-600 font-extrabold bg-rose-50 px-3 rounded-xl'
                                            : 'text-gray-900 hover:text-rose-600 px-1'
                                    }`
                                }
                            >
                                <div className="flex items-center gap-2">
                                    <FaHeart className="text-rose-500 text-sm" />
                                    <span>Favorites / Wishlist</span>
                                </div>
                                <span className="bg-rose-100 text-rose-700 text-xs font-black px-2 py-0.5 rounded-full">
                                    {favoriteCount}
                                </span>
                            </NavLink>

                            {/* Mobile Drawer Cart Link */}
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    openCart();
                                }}
                                className="w-full py-3 text-sm font-bold flex items-center justify-between text-gray-900 hover:text-amber-800 px-1"
                            >
                                <div className="flex items-center gap-2">
                                    <FaShoppingBag className="text-[#8E580B] text-sm" />
                                    <span>Shopping Cart</span>
                                </div>
                                <span className="bg-[#4A0A16] text-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full">
                                    {cartCount} items
                                </span>
                            </button>
                        </nav>

                        <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    openBooking();
                                }}
                                className="w-full btn-primary py-3 flex items-center justify-center gap-2 shadow-md text-xs font-bold"
                            >
                                <FaCalendarCheck /> Book Appointment
                            </button>

                            <div className="grid grid-cols-2 gap-2">
                                <a
                                    href="https://wa.me/918075340778"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center justify-center gap-2 text-emerald-800 font-bold bg-emerald-50 border border-emerald-300 py-2.5 rounded-xl text-xs"
                                >
                                    <FaWhatsapp size={15} /> WhatsApp
                                </a>
                                <a
                                    href="tel:+918075340778"
                                    className="flex items-center justify-center gap-2 text-primary-dark font-bold bg-primary-50 border border-primary-300 py-2.5 rounded-xl text-xs"
                                >
                                    <FaPhoneAlt size={12} /> Call Now
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
