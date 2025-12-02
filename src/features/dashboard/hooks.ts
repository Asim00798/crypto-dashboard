import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../app/store/store";
import type { RootState } from "../../app/store/store";
import {
  addFavorite,
  removeFavorite,
  addPriceAlert,
  removePriceAlert,
} from "./dashboardSlice";
import {
  selectFavorites,
  selectPriceAlerts,
  selectIsFavorite,
} from "./selectors";
import { useCallback } from "react";

export const useDashboard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const favorites = useSelector(selectFavorites);
  const priceAlerts = useSelector(selectPriceAlerts);

  const toggleFavorite = useCallback(
    (cryptoId: string) => {
      const isFavorite = favorites.includes(cryptoId);
      if (isFavorite) {
        dispatch(removeFavorite(cryptoId));
      } else {
        dispatch(addFavorite(cryptoId));
      }
    },
    [favorites, dispatch]
  );

  const handleAddPriceAlert = useCallback(
    (alert) => {
      dispatch(addPriceAlert(alert));
    },
    [dispatch]
  );

  const handleRemovePriceAlert = useCallback(
    (alertId: string) => {
      dispatch(removePriceAlert(alertId));
    },
    [dispatch]
  );

  return {
    favorites,
    priceAlerts,
    toggleFavorite,
    addPriceAlert: handleAddPriceAlert,
    removePriceAlert: handleRemovePriceAlert,
  };
};

export const useIsFavorite = (cryptoId: string) => {
  return useSelector((state: RootState) => selectIsFavorite(cryptoId)(state));
};
