import type { RootState } from "../store";

export const selectRecommended = (state: RootState) => state.books.recommended;
export const selectSuggestions = (state: RootState) => state.books.suggestions;
export const selectOwnBooks = (state: RootState) => state.books.own;
export const selectCurrentBook = (state: RootState) => state.books.current;
