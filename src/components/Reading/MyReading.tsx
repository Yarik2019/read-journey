import { useState } from "react";
import { Heading, toast } from "kodajetic";
import recordIcon from "../../assets/icons/record.svg";
import recordStopIcon from "../../assets/icons/record-stop.svg";
import type { OwnBook } from "../../api/books";
import { errorMessage } from "../../api/client";
import { useAppDispatch } from "../../redux/hooks";
import {
  deleteReading,
  finishReading,
  startReading,
} from "../../redux/books/operations";
import { estimateMinutesLeft, toActive, toSessions } from "../../data/reading";
import BookCover from "../BookCard/BookCover";
import FinishedDialog from "./FinishedDialog";
import ReadingForm from "./ReadingForm";
import ReadingProgress from "./ReadingProgress";
import type { ProgressView } from "./ReadingProgress";

const FORM_ID = "reading-form";

export default function MyReading({ book }: { book: OwnBook }) {
  const dispatch = useAppDispatch();
  const [view, setView] = useState<ProgressView>("diary");
  const [isFinishedOpen, setIsFinishedOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const sessions = toSessions(book);
  const active = toActive(book);
  const isDone = book.status === "done";
  const minutesLeft =
    active || isDone ? null : estimateMinutesLeft(sessions, book.totalPages);

  const run = async (action: () => Promise<OwnBook>, failTitle: string) => {
    setIsBusy(true);
    try {
      // The store keeps the updated book that the server sends back.
      return await action();
    } catch (error) {
      toast({
        intent: "danger",
        title: failTitle,
        description: errorMessage(error),
      });
      return null;
    } finally {
      setIsBusy(false);
    }
  };

  const handlePage = async (page: number) => {
    if (!active) {
      await run(
        () => dispatch(startReading({ id: book._id, page })).unwrap(),
        "Could not start reading",
      );
      return;
    }
    const next = await run(
      () => dispatch(finishReading({ id: book._id, page })).unwrap(),
      "Could not stop reading",
    );
    if (next?.status === "done") {
      setView("statistics");
      setIsFinishedOpen(true);
    }
  };

  return (
    <div className="flex flex-col gap-10 tablet:gap-15 desktop:flex-row">
      <aside className="flex flex-col gap-20 min-w-0 p-20 corner-2xl layer-base tablet:flex-row tablet:gap-30 tablet:p-30 desktop:flex-col desktop:shrink-0 desktop:w-350 desktop:px-20 desktop:pt-40 desktop:pb-20 desktop:gap-40 desktop:max-h-650">
        <ReadingForm
          id={FORM_ID}
          isReading={active !== null}
          isDisabled={isBusy || isDone}
          minPage={active?.startPage ?? 1}
          maxPage={book.totalPages}
          onSubmit={handlePage}
        />
        <ReadingProgress
          sessions={sessions}
          bookPages={book.totalPages}
          view={view}
          onViewChange={setView}
          onDelete={(readingId) =>
            run(
              () =>
                dispatch(
                  deleteReading({ bookId: book._id, readingId }),
                ).unwrap(),
              "Could not delete the session",
            )
          }
        />
      </aside>
      <section className="min-w-0 px-20 py-40 corner-2xl layer-base tablet:px-40 desktop:flex-1 desktop:min-h-650">
        <div className="flex items-start justify-between gap-10">
          <Heading level="h3" as="h1" className="type-h5 tablet:type-h3">
            My reading
          </Heading>
          {minutesLeft !== null && (
            <p className="ink-soft type-caption weight-medium tablet:type-label-md">
              {Math.floor(minutesLeft / 60)} hours and {minutesLeft % 60}{" "}
              minutes left
            </p>
          )}
          {isDone && (
            <p className="ink-soft type-caption weight-medium tablet:type-label-md">
              The book is read
            </p>
          )}
        </div>
        <div className="flex flex-col items-center mt-40 text-center">
          <BookCover
            className="w-135 tablet:w-225"
            src={book.imageUrl}
            width={224}
            height={340}
          />
          <h2 className="mt-10 mb-5 ink-strong type-label-md weight-bold tablet:mt-25 tablet:type-h5">
            {book.title}
          </h2>
          <p className="ink-soft type-caption-sm weight-medium tablet:type-label-md">
            {book.author}
          </p>
          {!isDone && (
            <button
              type="submit"
              form={FORM_ID}
              disabled={isBusy}
              className="mt-20 corner-round tablet:mt-25"
              aria-label={active ? "Stop reading" : "Start reading"}
            >
              <img
                src={active ? recordStopIcon : recordIcon}
                alt=""
                width={50}
                height={50}
              />
            </button>
          )}
        </div>
      </section>
      <FinishedDialog open={isFinishedOpen} onOpenChange={setIsFinishedOpen} />
    </div>
  );
}
