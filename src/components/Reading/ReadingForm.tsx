import { useState } from "react";
import type { SubmitEvent } from "react";
import { Button, Input } from "kodajetic";

type ReadingFormProps = {
  id: string;
  isReading: boolean;
  isDisabled?: boolean;
  minPage: number;
  maxPage: number;
  onSubmit: (page: number) => void;
};

export default function ReadingForm({
  id,
  isReading,
  isDisabled = false,
  minPage,
  maxPage,
  onSubmit,
}: ReadingFormProps) {
  const [error, setError] = useState("");
  const errorId = `${id}-error`;

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isDisabled) return;
    const form = event.currentTarget;
    const value = String(new FormData(form).get("page") ?? "").trim();
    const page = Number(value);
    if (!/^\d+$/.test(value) || page < minPage || page > maxPage) {
      setError(`Enter a page from ${minPage} to ${maxPage}`);
      form.querySelector("input")?.focus();
      return;
    }
    setError("");
    form.reset();
    onSubmit(page);
  };

  return (
    <form
      id={id}
      className="flex flex-col gap-10 min-w-0 tablet:flex-1 desktop:flex-none"
      data-kj-field="filled"
      noValidate
      onSubmit={handleSubmit}
    >
      <p className="ms-15 ink-strong type-caption weight-medium tablet:type-label-md">
        {isReading ? "Stop page:" : "Start page:"}
      </p>
      <Input
        className="min-h-45 tablet:min-h-50"
        name="page"
        prefix="Page number:"
        aria-label={isReading ? "Stop page number" : "Start page number"}
        aria-describedby={error ? errorId : undefined}
        aria-invalid={error ? true : undefined}
        status={error ? "error" : undefined}
        placeholder="0"
        inputMode="numeric"
        autoComplete="off"
        onChange={() => setError("")}
      />
      {error && (
        <p id={errorId} className="ms-15 ink-danger type-caption" role="alert">
          {error}
        </p>
      )}
      <Button
        type="submit"
        className="shape-pill self-start mt-10 weight-bold tablet:px-30"
        emphasis="outline"
        intent="neutral"
        disabled={isDisabled}
      >
        {isReading ? "To stop" : "To start"}
      </Button>
    </form>
  );
}
