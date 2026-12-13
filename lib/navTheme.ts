"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Kleiner globaler Zustand, mit dem eine Seite die dunkle Navbar erzwingen kann –
 * für Seiten, die man nicht über den Pfad erkennt (z.B. die 404-Seite).
 */
let forceDark = 0;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((l) => l());
}

/** In der Navbar: true, solange eine Seite die dunkle Navbar erzwingt */
export function useForceDarkNav() {
  return useSyncExternalStore(subscribe, () => forceDark > 0, () => false);
}

/** In einer Seite: erzwingt die dunkle Navbar, solange die Seite angezeigt wird */
export function useDarkNav() {
  useEffect(() => {
    forceDark++;
    emit();
    return () => {
      forceDark--;
      emit();
    };
  }, []);
}
