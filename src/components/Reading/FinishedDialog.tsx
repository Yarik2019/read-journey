import { Dialog } from "kodajetic";

type FinishedDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function FinishedDialog({
  open,
  onOpenChange,
}: FinishedDialogProps) {
  return (
    <Dialog
      classNames={{
        header: "depth-none",
        content: "items-center gap-0 px-40 pt-0 pb-50 text-center",
      }}
      width="sm"
      aria-label="The book is read"
      open={open}
      onOpenChange={onOpenChange}
    >
      <span className="mb-30 type-display" aria-hidden="true">
        📚
      </span>
      <h2 className="mb-15 ink-strong type-h5">The book is read</h2>
      <p className="max-w-250 ink-soft type-label-md">
        It was an <span className="ink-strong">exciting journey</span>, where
        each page revealed new horizons, and the characters became inseparable
        friends.
      </p>
    </Dialog>
  );
}
