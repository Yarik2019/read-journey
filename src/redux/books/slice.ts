import { createSlice } from "@reduxjs/toolkit";
import type { Book, OwnBook } from "../../api/books";
import type { RequestError } from "../../api/client";
import { logOut } from "../auth/operations";
import { sessionEnded } from "../auth/slice";
import {
  addBook,
  addRecommendedBook,
  deleteReading,
  fetchBook,
  fetchOwnBooks,
  fetchRecommended,
  fetchSuggestions,
  finishReading,
  removeBook,
  startReading,
} from "./operations";
import type { OwnFilter } from "./operations";

type Loadable = {
  isLoading: boolean;
  error: RequestError | null;
  /** The latest request: answers to older ones are ignored. */
  requestId: string | null;
};

const loadable: Loadable = { isLoading: false, error: null, requestId: null };

type BooksState = {
  recommended: Loadable & { items: Book[]; totalPages: number };
  suggestions: Loadable & { items: Book[] };
  own: Loadable & { items: OwnBook[]; filter: OwnFilter };
  current: Loadable & { book: OwnBook | null };
};

const initialState: BooksState = {
  recommended: { ...loadable, items: [], totalPages: 0 },
  suggestions: { ...loadable, items: [] },
  own: { ...loadable, items: [], filter: "all" },
  current: { ...loadable, book: null },
};

const fitsFilter = (book: OwnBook, filter: OwnFilter) =>
  filter === "all" || book.status === filter;

const start = (slot: Loadable, requestId: string) => {
  slot.isLoading = true;
  slot.error = null;
  slot.requestId = requestId;
};

/** False when a newer request has started since: its answer is the one to keep. */
const finish = (slot: Loadable, requestId: string) => {
  if (slot.requestId !== requestId) return false;
  slot.isLoading = false;
  return true;
};

const fail = (
  slot: Loadable,
  requestId: string,
  error: RequestError | undefined,
) => {
  if (!finish(slot, requestId)) return;
  slot.error = error ?? { message: "Something went wrong.", status: 0 };
};

const booksSlice = createSlice({
  name: "books",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRecommended.pending, (state, { meta }) =>
        start(state.recommended, meta.requestId),
      )
      .addCase(fetchRecommended.fulfilled, (state, { meta, payload }) => {
        if (!finish(state.recommended, meta.requestId)) return;
        state.recommended.items = payload.results;
        state.recommended.totalPages = payload.totalPages;
      })
      .addCase(fetchRecommended.rejected, (state, { meta, payload }) =>
        fail(state.recommended, meta.requestId, payload),
      )
      .addCase(fetchSuggestions.pending, (state, { meta }) =>
        start(state.suggestions, meta.requestId),
      )
      .addCase(fetchSuggestions.fulfilled, (state, { meta, payload }) => {
        if (finish(state.suggestions, meta.requestId)) {
          state.suggestions.items = payload.results;
        }
      })
      .addCase(fetchSuggestions.rejected, (state, { meta, payload }) =>
        fail(state.suggestions, meta.requestId, payload),
      )
      .addCase(fetchOwnBooks.fulfilled, (state, { meta, payload }) => {
        if (finish(state.own, meta.requestId)) state.own.items = payload;
      })
      .addCase(fetchOwnBooks.rejected, (state, { meta, payload }) =>
        fail(state.own, meta.requestId, payload),
      )
      .addCase(fetchBook.pending, (state, { meta }) =>
        start(state.current, meta.requestId),
      )
      .addCase(fetchBook.fulfilled, (state, { meta, payload }) => {
        if (finish(state.current, meta.requestId)) state.current.book = payload;
      })
      .addCase(fetchBook.rejected, (state, { meta, payload }) =>
        fail(state.current, meta.requestId, payload),
      );

    builder.addCase(fetchOwnBooks.pending, (state, { meta }) => {
      start(state.own, meta.requestId);
      state.own.filter = meta.arg;
    });

    // Changes: keep the library list and the open book in step.
    for (const thunk of [addBook, addRecommendedBook]) {
      builder.addCase(thunk.fulfilled, (state, { payload }) => {
        if (fitsFilter(payload, state.own.filter))
          state.own.items.push(payload);
      });
    }
    builder.addCase(removeBook.fulfilled, (state, { payload: id }) => {
      state.own.items = state.own.items.filter((book) => book._id !== id);
      if (state.current.book?._id === id) state.current.book = null;
    });
    for (const thunk of [startReading, finishReading, deleteReading]) {
      builder.addCase(thunk.fulfilled, (state, { payload }) => {
        state.current.book = payload;
        state.own.items = state.own.items.flatMap((book) =>
          book._id !== payload._id
            ? [book]
            : fitsFilter(payload, state.own.filter)
              ? [payload]
              : [],
        );
      });
    }

    // Another user may sign in next: forget this user's books.
    builder.addCase(logOut.fulfilled, () => initialState);
    builder.addCase(logOut.rejected, () => initialState);
    builder.addCase(sessionEnded, () => initialState);
  },
});

export default booksSlice.reducer;
