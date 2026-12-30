"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { buildBookingHref } from "@/lib/rituals";

const STORAGE_KEY = "murli_selected_puja";
const listeners = new Set<() => void>();

let memoryRitualId: string | null = null;
let hasHydratedStorage = false;

function readStoredRitualId(): string | null {
  if (typeof window === "undefined") return null;
  if (!hasHydratedStorage) {
    hasHydratedStorage = true;
    try {
      memoryRitualId = window.sessionStorage.getItem(STORAGE_KEY);
    } catch {
      memoryRitualId = null;
    }
  }
  return memoryRitualId;
}

function writeStoredRitualId(id: string | null) {
  hasHydratedStorage = true;
  memoryRitualId = id;
  if (typeof window !== "undefined") {
    try {
      if (id) {
        window.sessionStorage.setItem(STORAGE_KEY, id);
      } else {
        window.sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota or privacy mode errors
    }
  }
  listeners.forEach((cb) => cb());
}

function subscribeSelectedRitual(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  return () => {
    listeners.delete(onStoreChange);
  };
}

interface BookingContextValue {
  selectedRitualId: string | null;
  bookingHref: string;
  arrivalSeq: number;
  lastArrivedRitualId: string | null;
  selectRitual: (ritualId: string) => void;
  triggerArrival: (ritualId: string) => void;
  mobileTargetRef: React.RefObject<HTMLAnchorElement | null>;
  desktopTargetRef: React.RefObject<HTMLAnchorElement | null>;
  getActiveTargetEl: (fallbackEl: HTMLElement | null) => HTMLElement | null;
}

const BookingContext = createContext<BookingContextValue | null>(null);

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const selectedRitualId = useSyncExternalStore(
    subscribeSelectedRitual,
    readStoredRitualId,
    () => null
  );

  const [arrivalSeq, setArrivalSeq] = useState(0);
  const [lastArrivedRitualId, setLastArrivedRitualId] = useState<string | null>(
    null
  );

  const mobileTargetRef = useRef<HTMLAnchorElement | null>(null);
  const desktopTargetRef = useRef<HTMLAnchorElement | null>(null);

  const selectRitual = useCallback((ritualId: string) => {
    writeStoredRitualId(ritualId);
  }, []);

  const triggerArrival = useCallback((ritualId: string) => {
    setLastArrivedRitualId(ritualId);
    setArrivalSeq((k) => k + 1);
  }, []);

  const getActiveTargetEl = useCallback((fallbackEl: HTMLElement | null) => {
    const mobileEl = mobileTargetRef.current;
    if (mobileEl) {
      const mRect = mobileEl.getBoundingClientRect();
      if (mRect.width > 0 && mRect.height > 0) {
        return mobileEl;
      }
    }

    const desktopEl = desktopTargetRef.current;
    if (desktopEl) {
      const dRect = desktopEl.getBoundingClientRect();
      if (
        dRect.width > 0 &&
        dRect.height > 0 &&
        dRect.bottom > 8 &&
        dRect.top < window.innerHeight
      ) {
        return desktopEl;
      }
    }

    return fallbackEl;
  }, []);

  const bookingHref = useMemo(
    () => buildBookingHref(selectedRitualId ?? undefined),
    [selectedRitualId]
  );

  const value = useMemo<BookingContextValue>(
    () => ({
      selectedRitualId,
      bookingHref,
      arrivalSeq,
      lastArrivedRitualId,
      selectRitual,
      triggerArrival,
      mobileTargetRef,
      desktopTargetRef,
      getActiveTargetEl,
    }),
    [
      selectedRitualId,
      bookingHref,
      arrivalSeq,
      lastArrivedRitualId,
      selectRitual,
      triggerArrival,
      getActiveTargetEl,
    ]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return ctx;
}
