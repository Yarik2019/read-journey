import { Heading, IconButton } from "kodajetic";
import { HourglassIcon, PieChartIcon } from "kodajetic/icons";
import { countPagesRead } from "../../data/reading";
import type { ReadingSession } from "../../data/reading";
import Diary from "./Diary";
import Statistics from "./Statistics";

export type ProgressView = "diary" | "statistics";

const views = [
  { id: "diary", label: "Diary", icon: <HourglassIcon /> },
  { id: "statistics", label: "Statistics", icon: <PieChartIcon /> },
] as const;

type ReadingProgressProps = {
  sessions: ReadingSession[];
  bookPages: number;
  view: ProgressView;
  onViewChange: (view: ProgressView) => void;
  onDelete: (id: string) => void;
};

export default function ReadingProgress({
  sessions,
  bookPages,
  view,
  onViewChange,
  onDelete,
}: ReadingProgressProps) {
  if (sessions.length === 0) {
    return (
      <section className="tablet:shrink-0 tablet:w-310 desktop:flex desktop:flex-col desktop:flex-1 desktop:w-auto desktop:min-h-0">
        <Heading level="h5" as="h2" className="mb-15">
          Progress
        </Heading>
        <p className="ink-soft type-label-md">
          Here you will see when and how much you read. To record, click on the
          red button above.
        </p>
        <span
          className="grid place-items-center size-100 mt-20 mx-auto corner-round layer-lift type-display desktop:mt-60"
          aria-hidden="true"
        >
          🌟
        </span>
      </section>
    );
  }

  return (
    <section className="tablet:shrink-0 tablet:w-310 desktop:flex desktop:flex-col desktop:flex-1 desktop:w-auto desktop:min-h-0">
      <div className="flex items-start justify-between">
        <Heading level="h5" as="h2" className="mb-15">
          {view === "diary" ? "Diary" : "Statistics"}
        </Heading>
        <div className="flex gap-10">
          {views.map(({ id, label, icon }) => (
            <IconButton
              key={id}
              className="controls-xs"
              emphasis="quiet"
              intent="neutral"
              icon={icon}
              label={label}
              aria-pressed={view === id}
              onClick={() => onViewChange(id)}
            />
          ))}
        </div>
      </div>
      {view === "diary" ? (
        <Diary sessions={sessions} bookPages={bookPages} onDelete={onDelete} />
      ) : (
        <Statistics
          pagesRead={countPagesRead(sessions)}
          bookPages={bookPages}
        />
      )}
    </section>
  );
}
