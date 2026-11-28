"use client";

import { useSyncExternalStore } from "react";

type Listener = () => void;

export type Store<T> = {
  get: () => T;
  set: (next: T | ((prev: T) => T)) => void;
  subscribe: (listener: Listener) => () => void;
  serverSnapshot: () => T;
};

/**
 * A tiny external store. When `key` is given, state is persisted to
 * localStorage and synchronised across tabs. Server rendering and hydration
 * always see `initial`, so markup never mismatches; the persisted value is
 * applied immediately after hydration.
 */
export function createStore<T>(initial: T, key?: string, validate?: (raw: unknown) => T): Store<T> {
  let state = initial;
  let loaded = !key;
  const listeners = new Set<Listener>();

  const read = (raw: string | null): T => {
    if (raw == null) return initial;
    try {
      const parsed = JSON.parse(raw) as unknown;
      return validate ? validate(parsed) : (parsed as T);
    } catch {
      return initial;
    }
  };

  const load = () => {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    try {
      state = read(window.localStorage.getItem(key!));
    } catch {
      /* storage unavailable (private mode, blocked cookies) */
    }
  };

  const emit = () => listeners.forEach((l) => l());

  return {
    get: () => {
      load();
      return state;
    },
    serverSnapshot: () => initial,
    set: (next) => {
      load();
      state = typeof next === "function" ? (next as (p: T) => T)(state) : next;
      if (key) {
        try {
          window.localStorage.setItem(key, JSON.stringify(state));
        } catch {
          /* ignore quota / privacy errors */
        }
      }
      emit();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (key && e.key === key) {
          state = read(e.newValue);
          emit();
        }
      };
      window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.serverSnapshot);
}

const noopSubscribe = () => () => {};

/** False during server render and hydration, true afterwards. */
export function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}
