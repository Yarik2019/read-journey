import { request } from "./client";

export type Book = {
  _id: string;
  title: string;
  author: string;
  imageUrl: string | null;
  totalPages: number;
};

export type BookStatus = "unread" | "in-progress" | "done";

type ProgressEntry = {
  _id: string;
  startPage: number;
  startReading: string;
  finishPage?: number;
  finishReading?: string;
  speed?: number;
  status: "active" | "inactive";
};

export type OwnBook = Book & {
  status: BookStatus;
  owner: string;
  progress: ProgressEntry[];
  timeLeftToRead?: { hours: number; minutes: number; seconds: number };
};

export type RecommendedPage = {
  results: Book[];
  totalPages: number;
  page: number;
  perPage: number;
};

export const getRecommended = (query: {
  title?: string;
  author?: string;
  page?: number;
  limit?: number;
}) => request<RecommendedPage>("/books/recommend", { query });

export const addBook = (body: {
  title: string;
  author: string;
  totalPages: number;
}) => request<OwnBook>("/books/add", { method: "POST", body });

export const addRecommendedBook = (id: string) =>
  request<OwnBook>(`/books/add/${id}`, { method: "POST" });

export const removeBook = (id: string) =>
  request<{ id: string; message: string }>(`/books/remove/${id}`, {
    method: "DELETE",
  });

export const getOwnBooks = (status?: BookStatus) =>
  request<OwnBook[]>("/books/own", { query: { status } });

export const getBook = (id: string) => request<OwnBook>(`/books/${id}`);

export const startReading = (id: string, page: number) =>
  request<OwnBook>("/books/reading/start", {
    method: "POST",
    body: { id, page },
  });

export const finishReading = (id: string, page: number) =>
  request<OwnBook>("/books/reading/finish", {
    method: "POST",
    body: { id, page },
  });

export const deleteReading = (bookId: string, readingId: string) =>
  request<OwnBook>("/books/reading", {
    method: "DELETE",
    query: { bookId, readingId },
  });
