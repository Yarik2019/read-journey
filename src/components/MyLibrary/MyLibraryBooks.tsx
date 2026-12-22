import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  DropdownButton,
  Heading,
  IconButton,
  MenuItem,
  Spinner,
  toast,
} from "kodajetic";
import { TrashIcon } from "kodajetic/icons";
import type { Book } from "../../api/books";
import { errorMessage } from "../../api/client";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchOwnBooks, removeBook } from "../../redux/books/operations";
import type { OwnFilter } from "../../redux/books/operations";
import { selectOwnBooks } from "../../redux/books/selectors";
import BookCard from "../BookCard/BookCard";
import BookDialog from "../BookCard/BookDialog";

const statuses: { id: OwnFilter; label: string }[] = [
  { id: "unread", label: "Unread" },
  { id: "in-progress", label: "In progress" },
  { id: "done", label: "Done" },
  { id: "all", label: "All books" },
];

export default function MyLibraryBooks() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, filter, isLoading, error, requestId } =
    useAppSelector(selectOwnBooks);
  // The last choice stays in the store, so it is kept between visits to the page.
  const [status, setStatus] = useState<OwnFilter>(filter);
  const [selected, setSelected] = useState<Book | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);

  const load = () => dispatch(fetchOwnBooks(status));

  useEffect(() => {
    void dispatch(fetchOwnBooks(status));
  }, [dispatch, status]);

  const data =
    requestId !== null && !(isLoading && items.length === 0) ? items : null;

  const remove = async (book: Book) => {
    setRemoving(book._id);
    try {
      await dispatch(removeBook(book._id)).unwrap();
      toast({
        intent: "success",
        title: "Removed from your library",
        description: book.title,
      });
    } catch (err) {
      toast({
        intent: "danger",
        title: "Could not remove the book",
        description: errorMessage(err),
      });
    } finally {
      setRemoving(null);
    }
  };

  const startReading = async (book: Book) => {
    navigate(`/reading/${book._id}`);
    return true;
  };

  let content;
  if (error) {
    content = (
      <div
        className="grid grow place-items-center place-content-center gap-15"
        role="alert"
      >
        <p className="ink-soft">{errorMessage(error)}</p>
        <Button
          emphasis="outline"
          intent="neutral"
          className="shape-pill"
          onClick={() => void load()}
        >
          Try again
        </Button>
      </div>
    );
  } else if (!data) {
    content = (
      <div className="grid grow place-items-center type-h3">
        <Spinner label="Loading your library" />
      </div>
    );
  } else if (data.length === 0) {
    content = (
      <div className="grid grow place-items-center place-content-center gap-10 py-60 ink-strong text-center type-label-md tablet:gap-20 tablet:py-0">
        <span
          className="grid place-items-center size-100 corner-round layer-lift type-display tablet:size-130"
          aria-hidden="true"
        >
          📚
        </span>
        <p className="max-w-215 tablet:max-w-290">
          To start training, add{" "}
          <span className="ink-soft">some of your books</span> or from the
          recommended ones
        </p>
      </div>
    );
  } else {
    content = (
      <ul
        className={`grid cols-2 gap-x-20 gap-y-25 mt-20 p-0 tablet:cols-4 desktop:cols-5 ${isLoading ? "opacity-50" : ""}`}
        aria-label="My books"
        aria-busy={isLoading}
      >
        {data.map((book) => (
          <BookCard
            key={book._id}
            book={book}
            onOpen={setSelected}
            action={
              <IconButton
                className="controls-xs shrink-0"
                emphasis="outline"
                intent="danger"
                icon={<TrashIcon />}
                label={`Remove ${book.title}`}
                disabled={removing === book._id}
                onClick={() => remove(book)}
              />
            }
          />
        ))}
      </ul>
    );
  }

  return (
    <section className="flex flex-col min-w-0 px-20 py-40 corner-2xl layer-base tablet:px-40 desktop:flex-1 tablet:min-h-520 desktop:min-h-650">
      <div className="flex items-start justify-between gap-10">
        <Heading level="h3" as="h1" className="type-h5 tablet:type-h3">
          My library
        </Heading>
        <DropdownButton
          className="justify-between w-150 px-15"
          label={statuses.find(({ id }) => id === status)?.label}
          emphasis="outline"
          placement="bottom end"
          onAction={(id) => setStatus(id as OwnFilter)}
        >
          {statuses.map(({ id, label }) => (
            <MenuItem key={id} id={id}>
              {label}
            </MenuItem>
          ))}
        </DropdownButton>
      </div>
      {content}
      <BookDialog
        book={selected}
        actionLabel="Start reading"
        onAction={startReading}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
