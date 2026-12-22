import type { ReactNode } from "react";
import type { Book } from "../../api/books";
import BookCover from "./BookCover";

type BookCardProps = {
  book: Book;
  compact?: boolean;
  onOpen: (book: Book) => void;
  /** Extra control next to the title, such as a delete button. */
  action?: ReactNode;
};

export default function BookCard({
  book,
  compact = false,
  onOpen,
  action,
}: BookCardProps) {
  return (
    <li className="block min-w-0">
      <button
        type="button"
        className="kj-book-link block w-full corner-md text-start"
        aria-label={`${book.title}, ${book.author}`}
        onClick={() => onOpen(book)}
      >
        <BookCover
          className="w-full mb-10"
          src={book.imageUrl}
          width={274}
          height={416}
        />
      </button>
      <div className="flex items-start gap-5">
        <div className="flex-1 min-w-0">
          <p
            className={`truncate mb-5 ink-strong weight-bold ${compact ? "type-caption-sm" : "type-label-md"}`}
            title={book.title}
          >
            {book.title}
          </p>
          <p
            className="truncate ink-soft type-caption-sm weight-medium"
            title={book.author}
          >
            {book.author}
          </p>
        </div>
        {action}
      </div>
    </li>
  );
}
