"use client";

import { useSyncExternalStore } from "react";

/**
 * Saved properties, kept in the browser's localStorage so they survive a refresh.
 * useSyncExternalStore is React's built-in way to read data that lives outside React.
 * If storage is blocked (private mode), favourites still work for the current visit.
 */
const KEY = "aurel:favourites";
const EMPTY: string[] = [];
let memory: string[] | null = null;
const listeners = new Set<() => void>();

function readStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function getSnapshot(): string[] {
  if (memory === null) memory = readStorage();
  return memory;
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY) {
      memory = readStorage();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function write(next: string[]) {
  memory = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked: keep the in-memory list */
  }
  emit();
}

export function useFavourites() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  return {
    ids,
    count: ids.length,
    isSaved: (id: string) => ids.includes(id),
    toggle: (id: string) => write(ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]),
    remove: (id: string) => write(ids.filter((x) => x !== id)),
  };
}
