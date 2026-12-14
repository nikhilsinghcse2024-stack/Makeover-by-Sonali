import React, { createContext, useCallback, useContext, useState } from "react";

export interface BookingPrefill {
  services?: string[];
  occasion?: string;
  message?: string;
  source?: string;
}

interface BookingModalContextValue {
  isOpen: boolean;
  prefill: BookingPrefill;
  openBooking: (prefill?: BookingPrefill) => void;
  closeBooking: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill>({});

  const openBooking = useCallback((nextPrefill?: BookingPrefill) => {
    setPrefill(nextPrefill ?? {});
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingModalContext.Provider
      value={{ isOpen, prefill, openBooking, closeBooking }}
    >
      {children}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal(): BookingModalContextValue {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used inside BookingModalProvider");
  }
  return ctx;
}
