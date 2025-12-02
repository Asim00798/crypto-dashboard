import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CryptoDashboardState, PriceAlert } from "@/shared/types";
import { STORAGE_KEYS } from "@/shared/constants";
import { storage } from "@/shared/utils";

const initialState: CryptoDashboardState = {
  favorites: storage.get<string[]>(STORAGE_KEYS.WATCHLIST) || [],
  priceAlerts: [],
  isLoading: false,
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    // Favorites
    addFavorite: (state, action: PayloadAction<string>) => {
      if (!state.favorites.includes(action.payload)) {
        state.favorites.push(action.payload);
        storage.set(STORAGE_KEYS.WATCHLIST, state.favorites);
      }
    },
    removeFavorite: (state, action: PayloadAction<string>) => {
      state.favorites = state.favorites.filter((id) => id !== action.payload);
      storage.set(STORAGE_KEYS.WATCHLIST, state.favorites);
    },
    setFavorites: (state, action: PayloadAction<string[]>) => {
      state.favorites = action.payload;
      storage.set(STORAGE_KEYS.WATCHLIST, state.favorites);
    },

    // Price alerts
    addPriceAlert: (state, action: PayloadAction<PriceAlert>) => {
      state.priceAlerts.push(action.payload);
    },
    removePriceAlert: (state, action: PayloadAction<string>) => {
      state.priceAlerts = state.priceAlerts.filter(
        (alert) => alert.id !== action.payload
      );
    },
    updatePriceAlert: (state, action: PayloadAction<PriceAlert>) => {
      const index = state.priceAlerts.findIndex(
        (alert) => alert.id === action.payload.id
      );
      if (index !== -1) {
        state.priceAlerts[index] = action.payload;
      }
    },

    // Loading and error
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
  setFavorites,
  addPriceAlert,
  removePriceAlert,
  updatePriceAlert,
  setLoading,
  setError,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
