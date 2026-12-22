import { useState } from "react";
import { Button, Dialog } from "kodajetic";
import type { Book } from "../../api/books";
import BookCover from "./BookCover";

type BookDialogProps = {
  book: Book | null;
  actionLabel: string;
  /** Runs on the button; the dialog closes when it resolves to true. */
  onAction: (book: Book) => Promise<boolean>;
  onClose: () => void;
};

export default function BookDialog({
  book,
  actionLabel,
  onAction,
  onClose,
}: BookDialogProps) {
  const [isBusy, setIsBusy] = useState(false);

  const handleAction = async () => {
    if (!book) return;
    setIsBusy(true);
    try {
      if (await onAction(book)) onClose();
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <Dialog
      classNames={{
        header: "depth-none",
        content: "items-center gap-0 px-40 pt-0 pb-50 text-center",
      }}
      width="sm"
      aria-label={book?.title ?? "Book"}
      open={book !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      {book && (
        <>
          <BookCover
            className="w-140 mb-15 tablet:w-155"
            src={book.imageUrl}
            width={153}
            height={233}
          />
          <h2 className="mb-5 ink-strong type-h5">{book.title}</h2>
          <p className="mb-5 ink-soft type-label-md">{book.author}</p>
          <p className="mb-30 ink-strong type-caption">
            {book.totalPages} pages
          </p>
          <Button
            className="shape-pill weight-bold tablet:px-30"
            emphasis="outline"
            intent="neutral"
            disabled={isBusy}
            onClick={handleAction}
          >
            {actionLabel}
          </Button>
        </>
      )}
    </Dialog>
  );
}
