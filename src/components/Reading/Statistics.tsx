import { ProgressRing } from "kodajetic";
import { formatPercent } from "../../data/reading";

type StatisticsProps = { pagesRead: number; bookPages: number };

export default function Statistics({ pagesRead, bookPages }: StatisticsProps) {
  const percent = formatPercent(pagesRead, bookPages);

  return (
    <>
      <p className="ink-soft type-label-md">
        Each page, each chapter is a new round of knowledge, a new step towards
        understanding. By rewriting statistics, we create our own reading
        history.
      </p>
      <div className="grid place-items-center place-content-center gap-20 mt-20 p-15 corner-md layer-lift ink-soft type-caption weight-medium desktop:flex-1 desktop:min-h-0">
        <ProgressRing
          className="kj-stats-ring size-140 desktop:size-165"
          classNames={{ value: "type-h5" }}
          label="Book progress"
          intent="success"
          value={pagesRead}
          maxValue={bookPages}
          valueLabel={pagesRead >= bookPages ? "100%" : percent}
        />
        <div className="flex items-start gap-15">
          <span
            className="flex-none size-15 mt-5 corner-xs signal-success-fill"
            aria-hidden="true"
          />
          <div>
            <p className="mb-5 ink-strong type-label-lg">{percent}</p>
            <p>
              {pagesRead} {pagesRead === 1 ? "page" : "pages"} read
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
