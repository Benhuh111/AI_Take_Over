"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type Ctx = {
  favs: number[];
  toggle: (id: number) => void;
  isFav: (id: number) => boolean;
};

const FavoritesContext = createContext<Ctx | null>(null);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  // Initialize from localStorage lazily when on client
  const [favs, setFavs] = useState<number[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem('favorites');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('favorites', JSON.stringify(favs));
    } catch {}
  }, [favs]);

  const value = useMemo<Ctx>(() => ({
    favs,
    toggle: (id: number) =>
      setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    isFav: (id: number) => favs.includes(id),
  }), [favs]);

  return (
    <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>
  );
}

export function useFavorites(): Ctx {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
