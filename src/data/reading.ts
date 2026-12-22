import type { OwnBook } from "../api/books";

export type ReadingSession = {
  /** The server's progress entry id, needed to delete it. */
  id: string;
  startPage: number;
  finishPage: number;
  startedAt: number;
  finishedAt: number;
};

export type ActiveReading = { startPage: number; startedAt: number };

const MINUTE = 60_000;

/** Finished sessions of a book, from its server progress. */
export function toSessions(book: OwnBook): ReadingSession[] {
  return book.progress.flatMap((entry) =>
    entry.status === "inactive" &&
    entry.finishPage !== undefined &&
    entry.finishReading
      ? [
          {
            id: entry._id,
            startPage: entry.startPage,
            finishPage: entry.finishPage,
            startedAt: Date.parse(entry.startReading),
            finishedAt: Date.parse(entry.finishReading),
          },
        ]
      : [],
  );
}

/** The session being read now, if any. */
export function toActive(book: OwnBook): ActiveReading | null {
  const entry = book.progress.find(({ status }) => status === "active");
  return entry
    ? { startPage: entry.startPage, startedAt: Date.parse(entry.startReading) }
    : null;
}

export const sessionPages = ({ startPage, finishPage }: ReadingSession) =>
  finishPage - startPage + 1;

/** Whole minutes, at least one, so a very short session has a sane speed. */
export const sessionMinutes = ({ startedAt, finishedAt }: ReadingSession) =>
  Math.max(1, Math.round((finishedAt - startedAt) / MINUTE));

export const sessionSpeed = (session: ReadingSession) =>
  Math.round((sessionPages(session) / sessionMinutes(session)) * 60);

/** Pages read at least once: a page read in two sessions counts once. */
export function countPagesRead(sessions: ReadingSession[]) {
  let total = 0;
  let lastPage = 0;
  for (const { startPage, finishPage } of [...sessions].sort(
    (a, b) => a.startPage - b.startPage,
  )) {
    total += Math.max(0, finishPage - Math.max(startPage - 1, lastPage));
    lastPage = Math.max(lastPage, finishPage);
  }
  return total;
}

/** Time to the end of the book at the average speed; null when there is nothing to estimate. */
export function estimateMinutesLeft(
  sessions: ReadingSession[],
  bookPages: number,
) {
  const left = bookPages - countPagesRead(sessions);
  if (sessions.length === 0 || left <= 0) return null;
  const pages = sessions.reduce(
    (sum, session) => sum + sessionPages(session),
    0,
  );
  const minutes = sessions.reduce(
    (sum, session) => sum + sessionMinutes(session),
    0,
  );
  return Math.max(1, Math.round((left * minutes) / pages));
}

export const formatPercent = (pages: number, bookPages: number) =>
  `${Number(((pages / bookPages) * 100).toFixed(2))}%`;

const dayFormat = new Intl.DateTimeFormat("uk-UA", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

/** Newest day first, newest session first. */
export function groupByDay(sessions: ReadingSession[]) {
  const days = new Map<string, ReadingSession[]>();
  for (const session of [...sessions].sort(
    (a, b) => b.finishedAt - a.finishedAt,
  )) {
    const day = dayFormat.format(session.finishedAt);
    days.set(day, [...(days.get(day) ?? []), session]);
  }
  return [...days].map(([date, daySessions]) => ({
    date,
    sessions: daySessions,
  }));
}
