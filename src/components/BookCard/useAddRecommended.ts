import { toast } from "kodajetic";
import type { Book } from "../../api/books";
import { errorMessage } from "../../api/client";
import { useAppDispatch } from "../../redux/hooks";
import { addRecommendedBook } from "../../redux/books/operations";

/** Adds a recommended book to the library with a toast; resolves to true when added. */
export function useAddRecommended() {
  const dispatch = useAppDispatch();

  return async (book: Book) => {
    try {
      await dispatch(addRecommendedBook(book)).unwrap();
      toast({
        intent: "success",
        title: "Added to your library",
        description: book.title,
      });
      return true;
    } catch (error) {
      toast({
        intent: "warning",
        title: "Could not add the book",
        description: errorMessage(error),
      });
      return false;
    }
  };
}
