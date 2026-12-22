import type { RootState } from "../store";

export const selectUser = (state: RootState) => state.auth.user;
export const selectIsLoggedIn = (state: RootState) => state.auth.user !== null;
export const selectIsRefreshing = (state: RootState) => state.auth.isRefreshing;
