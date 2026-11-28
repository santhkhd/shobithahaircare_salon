import React, { createContext, useContext, useState } from 'react';
import BookingModal from '../components/BookingModal';

const BookingContext = createContext();

export const useBooking = () => useContext(BookingContext);

export const BookingProvider = ({ children }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [preSelectedService, setPreSelectedService] = useState(null);
    const [bookingBag, setBookingBag] = useState([]);

    const openBooking = (service = null) => {
        setPreSelectedService(service);
        setIsModalOpen(true);
    };

    const closeBooking = () => {
        setIsModalOpen(false);
        setPreSelectedService(null);
    };

    const toggleBookingBagItem = (service) => {
        if (!service || !service.id) return;
        setBookingBag((prev) => {
            const exists = prev.some((item) => item.id === service.id);
            if (exists) return prev.filter((item) => item.id !== service.id);
            return [...prev, service];
        });
    };

    const clearBookingBag = () => setBookingBag([]);

    const openBookingWithBag = () => {
        if (bookingBag.length === 0) {
            openBooking();
            return;
        }
        const names = bookingBag.map((s) => `${s.name} (${s.price})`).join(', ');
        openBooking({
            category: bookingBag[0]?.category || 'Combo Package',
            name: `${bookingBag.length} Selected Services: ${names}`,
        });
    };

    return (
        <BookingContext.Provider value={{
            openBooking,
            bookingBag,
            toggleBookingBagItem,
            clearBookingBag,
            openBookingWithBag,
        }}>
            {children}
            <BookingModal isOpen={isModalOpen} onClose={closeBooking} preSelectedService={preSelectedService} />
        </BookingContext.Provider>
    );
};
