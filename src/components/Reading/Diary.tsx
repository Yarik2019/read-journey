import { IconButton, Sparkline } from "kodajetic";
import { TrashIcon } from "kodajetic/icons";
import {
  formatPercent,
  groupByDay,
  sessionMinutes,
  sessionPages,
  sessionSpeed,
} from "../../data/reading";
import type { ReadingSession } from "../../data/reading";

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? "" : "s"}`;

type DiaryProps = {
  sessions: ReadingSession[];
  bookPages: number;
  onDelete: (id: string) => void;
};

export default function Diary({ sessions, bookPages, onDelete }: DiaryProps) {
  return (
    <ol className="flex flex-col gap-20 max-h-340 p-15 overflow-y-auto scrollbar-thin corner-md layer-lift ink-soft type-caption weight-medium desktop:max-h-650">
      {groupByDay(sessions).map((day, index) => (
        <li key={day.date} className="kj-diary-day block relative">
          <div className="flex items-center justify-between mb-20 pe-30">
            <h3
              className={`kj-diary-date flex items-center gap-10 type-label-md weight-bold ${index === 0 ? "ink-strong" : "ink-soft"}`}
            >
              {day.date}
            </h3>
            <p>
              {plural(
                day.sessions.reduce((sum, item) => sum + sessionPages(item), 0),
                "page",
              )}
            </p>
          </div>
          <ul className="grid gap-20 p-0 ps-25">
            {day.sessions.map((session) => {
              const percent = formatPercent(sessionPages(session), bookPages);
              return (
                <li key={session.id} className="flex items-start gap-10">
                  <div className="flex-1 min-w-0">
                    <p className="mb-5 ink-strong type-label-lg">{percent}</p>
                    <p>{plural(sessionMinutes(session), "minute")}</p>
                  </div>
                  <div className="shrink-0 w-65 text-center">
                    <Sparkline
                      className="block mx-auto mb-5 glyph-success"
                      type="area"
                      trend="up"
                      width={60}
                      height={20}
                      data={[session.startPage, session.finishPage]}
                    />
                    <p>{plural(sessionSpeed(session), "page")} per hour</p>
                  </div>
                  <IconButton
                    className="controls-xs"
                    emphasis="quiet"
                    intent="neutral"
                    icon={<TrashIcon />}
                    label={`Delete session: ${day.date}, ${percent}`}
                    onClick={() => onDelete(session.id)}
                  />
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
  );
}
