import * as booksApi from "../../api/books";
import type { Book, BookStatus } from "../../api/books";
import { toRequestError } from "../../api/client";
import { createAppAsyncThunk } from "../createAppAsyncThunk";

export type OwnFilter = BookStatus | "all";

/** Wraps an API call so its error becomes a serializable RequestError. */
function apiThunk<Arg, Result>(
  type: string,
  call: (arg: Arg) => Promise<Result>,
) {
  return createAppAsyncThunk(type, async (arg: Arg, { rejectWithValue }) => {
    try {
      return await call(arg);
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  });
}

export const fetchRecommended = apiThunk(
  "books/fetchRecommended",
  (query: { title: string; author: string; page: number; limit: number }) =>
    booksApi.getRecommended(query),
);

export const fetchSuggestions = createAppAsyncThunk(
  "books/fetchSuggestions",
  async (_, { rejectWithValue }) => {
    try {
      return await booksApi.getRecommended({ page: 1, limit: 3 });
    } catch (error) {
      return rejectWithValue(toRequestError(error));
    }
  },
);

export const fetchOwnBooks = apiThunk("books/fetchOwn", (status: OwnFilter) =>
  booksApi.getOwnBooks(status === "all" ? undefined : status),
);

export const addBook = apiThunk(
  "books/add",
  (values: { title: string; author: string; totalPages: number }) =>
    booksApi.addBook(values),
);

export const addRecommendedBook = apiThunk(
  "books/addRecommended",
  async (book: Book) => {
    // The server accepts the same recommended book twice, so check first.
    const own = await booksApi.getOwnBooks();
    if (
      own.some(
        ({ title, author }) => title === book.title && author === book.author,
      )
    ) {
      throw new Error("This book is already in your library");
    }
    return booksApi.addRecommendedBook(book._id);
  },
);

export const removeBook = apiThunk("books/remove", async (id: string) => {
  await booksApi.removeBook(id);
  return id;
});

export const fetchBook = apiThunk("books/fetchOne", (id: string) =>
  booksApi.getBook(id),
);

export const startReading = apiThunk(
  "books/startReading",
  ({ id, page }: { id: string; page: number }) =>
    booksApi.startReading(id, page),
);

export const finishReading = apiThunk(
  "books/finishReading",
  ({ id, page }: { id: string; page: number }) =>
    booksApi.finishReading(id, page),
);

export const deleteReading = apiThunk(
  "books/deleteReading",
  ({ bookId, readingId }: { bookId: string; readingId: string }) =>
    booksApi.deleteReading(bookId, readingId),
);
