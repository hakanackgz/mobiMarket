import type { SerializedError } from '@reduxjs/toolkit';

interface FavoriteState {
  favoriteList: any[];
  pending: boolean;
  errorMessage: SerializedError | null;
  favoritePending:boolean,
  modal:object
}

export type { FavoriteState };
