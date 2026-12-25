import { create } from "zustand";

interface AppState {
  /** Tracks the user's most recent search queries during this session. */
  recentQueries: string[];
  addRecentQuery: (query: string) => void;
  clearRecentQueries: () => void;
}

const MAX_RECENT = 5;

export const useAppStore = create<AppState>((set) => ({
  recentQueries: [],
  addRecentQuery: (raw) => {
    const query = raw.trim();
    if (!query) return;
    set((state) => ({
      recentQueries: [query, ...state.recentQueries.filter((item) => item !== query)].slice(
        0,
        MAX_RECENT,
      ),
    }));
  },
  clearRecentQueries: () => set({ recentQueries: [] }),
}));
