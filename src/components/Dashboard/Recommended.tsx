import { useEffect, useState } from "react";
import { Button, Heading, IconButton, Spinner, Text } from "kodajetic";
import { ChevronLeftIcon, ChevronRightIcon } from "kodajetic/icons";
import type { Book } from "../../api/books";
import { errorMessage } from "../../api/client";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { fetchRecommended } from "../../redux/books/operations";
import { selectRecommended } from "../../redux/books/selectors";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import BookCard from "../BookCard/BookCard";
import BookDialog from "../BookCard/BookDialog";
import { useAddRecommended } from "../BookCard/useAddRecommended";
import type { BookFilters } from "./Filters";

// Two rows per page (one on phones); keep in step with the cols-* classes of the list below.
function usePageSize() {
  const isTablet = useMediaQuery("(min-width: 760px)");
  const isDesktop = useMediaQuery("(min-width: 1280px)");
  if (isDesktop) return 10;
  return isTablet ? 8 : 2;
}

type RecommendedProps = { filters: BookFilters };

export default function Recommended({ filters }: RecommendedProps) {
  const limit = usePageSize();
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Book | null>(null);

  const dispatch = useAppDispatch();
  const addToLibrary = useAddRecommended();
  const {
    items: books,
    totalPages,
    isLoading,
    error,
    requestId,
  } = useAppSelector(selectRecommended);

  const { title, author } = filters;
  const load = () => dispatch(fetchRecommended({ title, author, page, limit }));

  useEffect(() => {
    void dispatch(fetchRecommended({ title, author, page, limit }));
  }, [dispatch, title, author, page, limit]);

  // Until the first answer comes, the list may hold books of another search.
  const hasData = requestId !== null && !(isLoading && books.length === 0);

  return (
    <section className="min-w-0 px-20 py-40 corner-2xl layer-base tablet:px-40 desktop:flex-1">
      <div className="flex items-start justify-between gap-10 mb-20">
        <Heading level="h3" as="h1" className="type-h5 tablet:type-h3">
          Recommended
        </Heading>
        <div className="flex gap-10">
          <IconButton
            className="corner-round"
            emphasis="outline"
            intent="neutral"
            label="Previous page"
            icon={<ChevronLeftIcon />}
            disabled={page <= 1 || isLoading}
            onClick={() => setPage(page - 1)}
          />
          <IconButton
            className="corner-round"
            emphasis="outline"
            intent="neutral"
            label="Next page"
            icon={<ChevronRightIcon />}
            disabled={page >= totalPages || isLoading}
            onClick={() => setPage(page + 1)}
          />
        </div>
      </div>

      {error ? (
        <div className="grid justify-items-start gap-15" role="alert">
          <Text ink="soft">{errorMessage(error)}</Text>
          <Button
            emphasis="outline"
            intent="neutral"
            className="shape-pill"
            onClick={() => void load()}
          >
            Try again
          </Button>
        </div>
      ) : !hasData ? (
        <div className="grid place-items-center min-h-200 type-h3">
          <Spinner label="Loading books" />
        </div>
      ) : books.length === 0 ? (
        <Text ink="soft" role="status">
          No books match these filters.
        </Text>
      ) : (
        <ul
          className={`grid cols-2 gap-x-20 gap-y-25 p-0 tablet:cols-4 desktop:cols-5 ${isLoading ? "opacity-50" : ""}`}
          aria-label="Recommended books"
          aria-busy={isLoading}
        >
          {books.map((book) => (
            <BookCard key={book._id} book={book} onOpen={setSelected} />
          ))}
        </ul>
      )}

      <BookDialog
        book={selected}
        actionLabel="Add to library"
        onAction={addToLibrary}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
