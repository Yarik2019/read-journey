import type { FieldError as Error } from "react-hook-form";

export default function FieldError({
  id,
  error,
}: {
  id: string;
  error?: Error;
}) {
  if (!error?.message) return null;
  return (
    <p id={id} className="ms-15 ink-danger type-caption" role="alert">
      {error.message}
    </p>
  );
}
