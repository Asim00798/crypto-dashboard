import type { RootState } from "../../app/store/store";

export const selectFavorites = (state: RootState) => state.dashboard.favorites;
export const selectPriceAlerts = (state: RootState) =>
  state.dashboard.priceAlerts;
export const selectDashboardLoading = (state: RootState) =>
  state.dashboard.isLoading;
export const selectDashboardError = (state: RootState) => state.dashboard.error;
export const selectIsFavorite = (id: string) => (state: RootState) =>
  state.dashboard.favorites.includes(id);
