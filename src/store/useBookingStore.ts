import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Booking } from '../features/booking/types';

interface BookingStore {
  currentBooking: Partial<Booking> | null;
  bookings: Booking[];
  setCurrentBooking: (booking: Partial<Booking>) => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
  clearCurrentBooking: () => void;
}

export const useBookingStore = create<BookingStore>()(
  persist(
    (set) => ({
      currentBooking: null,
      bookings: [],
      setCurrentBooking: (booking) => set({ currentBooking: booking }),
      addBooking: (booking) => set((state) => ({
        bookings: [...state.bookings, booking]
      })),
      cancelBooking: (id) => set((state) => ({
        bookings: state.bookings.filter((b) => b.id !== id)
      })),
      clearCurrentBooking: () => set({ currentBooking: null }),
    }),
    { name: 'booking-storage' }
  )
);