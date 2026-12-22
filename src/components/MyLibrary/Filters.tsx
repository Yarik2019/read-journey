import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button, Heading, Input, Link, Spinner, toast } from "kodajetic";
import arrowIcon from "../../assets/icons/log-in.svg";
import type { Book } from "../../api/books";
import { errorMessage } from "../../api/client";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { addBook, fetchSuggestions } from "../../redux/books/operations";
import { selectSuggestions } from "../../redux/books/selectors";
import FieldError from "../Auth/FieldError";
import BookCard from "../BookCard/BookCard";
import BookDialog from "../BookCard/BookDialog";
import { useAddRecommended } from "../BookCard/useAddRecommended";
import RouterLink from "../RouterLink/RouterLink";

const schema = z.object({
  title: z.string().trim().min(1, "Enter the title"),
  author: z.string().trim().min(1, "Enter the author"),
  totalPages: z
    .string()
    .trim()
    .regex(/^\d+$/, "Enter a whole number")
    .transform(Number)
    .refine((pages) => pages > 0, "At least 1 page"),
});

type FormInput = z.input<typeof schema>;
type FormValues = z.output<typeof schema>;

export default function Filters() {
  const dispatch = useAppDispatch();
  const addSuggestion = useAddRecommended();
  const [selected, setSelected] = useState<Book | null>(null);
  const suggestions = useAppSelector(selectSuggestions);

  useEffect(() => {
    void dispatch(fetchSuggestions());
  }, [dispatch]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormInput, unknown, FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", author: "", totalPages: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const book = await dispatch(addBook(values)).unwrap();
      toast({
        intent: "success",
        title: "Added to your library",
        description: book.title,
      });
      reset();
    } catch (error) {
      toast({
        intent: "danger",
        title: "Could not add the book",
        description: errorMessage(error),
      });
    }
  };

  return (
    <aside className="flex flex-col gap-20 min-w-0 p-20 corner-2xl layer-base tablet:flex-row tablet:gap-30 tablet:p-30 desktop:flex-col desktop:shrink-0 desktop:w-350 desktop:px-20 desktop:pt-40 desktop:pb-20 desktop:justify-between">
      <form
        className="flex flex-col gap-10 min-w-0 tablet:flex-1 desktop:flex-none"
        data-kj-field="filled"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <p className="ms-15 ink-strong type-caption weight-medium tablet:type-label-md">
          Create your library:
        </p>
        <Input
          className="min-h-45 tablet:min-h-50"
          prefix="Book title:"
          aria-label="Book title"
          placeholder="Enter text"
          autoComplete="off"
          status={errors.title ? "error" : undefined}
          aria-invalid={errors.title ? true : undefined}
          aria-describedby={errors.title ? "add-title-error" : undefined}
          {...register("title")}
        />
        <FieldError id="add-title-error" error={errors.title} />
        <Input
          className="min-h-45 tablet:min-h-50"
          prefix="The author:"
          aria-label="The author"
          placeholder="Enter text"
          autoComplete="off"
          status={errors.author ? "error" : undefined}
          aria-invalid={errors.author ? true : undefined}
          aria-describedby={errors.author ? "add-author-error" : undefined}
          {...register("author")}
        />
        <FieldError id="add-author-error" error={errors.author} />
        <Input
          className="min-h-45 tablet:min-h-50"
          prefix="Number of pages:"
          aria-label="Number of pages"
          placeholder="0"
          inputMode="numeric"
          autoComplete="off"
          status={errors.totalPages ? "error" : undefined}
          aria-invalid={errors.totalPages ? true : undefined}
          aria-describedby={errors.totalPages ? "add-pages-error" : undefined}
          {...register("totalPages")}
        />
        <FieldError id="add-pages-error" error={errors.totalPages} />
        <Button
          type="submit"
          className="shape-pill self-start mt-10 weight-bold tablet:px-30"
          emphasis="outline"
          intent="neutral"
          disabled={isSubmitting}
        >
          Add book
        </Button>
      </form>

      <section className="p-20 corner-md layer-lift type-label-md tablet:shrink-0 tablet:w-310 desktop:w-auto">
        <Heading level="h5" as="h2" className="mb-20">
          Recommended books
        </Heading>
        {suggestions.error ? (
          <p className="ink-soft">{errorMessage(suggestions.error)}</p>
        ) : suggestions.requestId !== null && !suggestions.isLoading ? (
          <ul className="grid cols-3 gap-20 max-w-250 p-0">
            {suggestions.items.map((book) => (
              <BookCard
                key={book._id}
                book={book}
                compact
                onOpen={setSelected}
              />
            ))}
          </ul>
        ) : (
          <div className="grid place-items-center min-h-100 type-h5">
            <Spinner label="Loading books" />
          </div>
        )}
        <div className="flex items-center justify-between mt-15 tablet:mt-20">
          <Link as={RouterLink} href="/" className="ink-soft hover:ink-strong">
            Home
          </Link>
          <RouterLink href="/" aria-label="Go to recommended books">
            <img
              src={arrowIcon}
              width={24}
              height={24}
              alt=""
              className="block"
            />
          </RouterLink>
        </div>
      </section>

      <BookDialog
        book={selected}
        actionLabel="Add to library"
        onAction={addSuggestion}
        onClose={() => setSelected(null)}
      />
    </aside>
  );
}
