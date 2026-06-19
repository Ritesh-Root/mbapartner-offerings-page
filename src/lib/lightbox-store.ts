import { useSyncExternalStore } from "react";

export type LightboxName = "L1" | "L2" | "L3" | "L4" | "L5" | "CHECKOUT";

export type LightboxContext = {
  title?: string;
  price?: number;
  originatingOfferingSlug?: string;
  preselectedComboSlug?: string;
  offeringSlug?: string;
  prefilledOffering?: string;
};

type State = { open: LightboxName | null; ctx: LightboxContext };

let state: State = { open: null, ctx: {} };
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((l) => l());
}

export const lightboxStore = {
  getSnapshot: () => state,
  subscribe: (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  open(name: LightboxName, ctx: LightboxContext = {}) {
    state = { open: name, ctx };
    emit();
  },
  close() {
    state = { open: null, ctx: {} };
    emit();
  },
};

export function useLightbox() {
  return useSyncExternalStore(
    lightboxStore.subscribe,
    lightboxStore.getSnapshot,
    lightboxStore.getSnapshot,
  );
}
