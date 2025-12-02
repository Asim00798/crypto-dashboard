import { useAppSelector, useAppDispatch } from "@/app/hooks";
import { addFavorite, removeFavorite } from "@/features/dashboard/dashboardSlice";
import type { RootState } from "@/app/store";

export const useIsFavorite = (id: string) =>
  useAppSelector((state: RootState) => state.dashboard.favorites.includes(id));

export const useFavorites = () => {
  return useAppSelector((state: RootState) => state.dashboard.favorites);
};

export const useFavoriteActions = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state: RootState) => state.dashboard.favorites);

  return {
    toggleFavorite: (id: string) => {
      if (favorites.includes(id)) {
        dispatch(removeFavorite(id));
      } else {
        dispatch(addFavorite(id));
      }
    },
  };
};
