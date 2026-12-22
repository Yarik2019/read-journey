type BookCoverProps = {
  src: string | null;
  className?: string;
  width: number;
  height: number;
};

/** The book's cover, or a placeholder for books added without one. */
export default function BookCover({
  src,
  className = "",
  width,
  height,
}: BookCoverProps) {
  if (!src) {
    return (
      <div
        className={`grid place-items-center aspect-2-3 corner-md layer-lift type-h3 ${className}`}
        aria-hidden="true"
      >
        📕
      </div>
    );
  }
  return (
    <img
      className={`aspect-2-3 object-cover corner-md layer-lift ${className}`}
      src={src}
      alt=""
      width={width}
      height={height}
      loading="lazy"
    />
  );
}
