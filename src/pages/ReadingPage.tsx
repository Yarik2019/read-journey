import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { Button, Spinner, Text } from "kodajetic";
import { errorMessage } from "../api/client";
import MyReading from "../components/Reading/MyReading";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { fetchBook } from "../redux/books/operations";
import { selectCurrentBook } from "../redux/books/selectors";
import NotFoundPage from "./NotFoundPage";

export default function ReadingPage() {
  const { bookId = "" } = useParams();
  const dispatch = useAppDispatch();
  const { book, error, isLoading } = useAppSelector(selectCurrentBook);

  useEffect(() => {
    void dispatch(fetchBook(bookId));
  }, [dispatch, bookId]);

  // The store may still hold the book opened before this one.
  const shown = book?._id === bookId ? book : null;

  if (!isLoading && error && (error.status === 404 || error.status === 400)) {
    return <NotFoundPage />;
  }
  if (!isLoading && error) {
    return (
      <section
        className="grid place-content-center place-items-center gap-20 min-h-500 p-20 corner-2xl layer-base text-center"
        role="alert"
      >
        <Text ink="soft">{errorMessage(error)}</Text>
        <Button
          emphasis="outline"
          intent="neutral"
          className="shape-pill"
          onClick={() => void dispatch(fetchBook(bookId))}
        >
          Try again
        </Button>
      </section>
    );
  }
  if (!shown) {
    return (
      <div className="grid place-items-center min-h-500 corner-2xl layer-base type-h3">
        <Spinner label="Loading the book" />
      </div>
    );
  }
  return <MyReading key={shown._id} book={shown} />;
}
