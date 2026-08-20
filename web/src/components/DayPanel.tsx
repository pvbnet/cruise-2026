import { format, parseISO } from "date-fns";
import { GOOGLE_FORM_URL } from "../config";
import { getStageLabel } from "../data/tripStages";
import { entriesForStage, useDiaryEntries } from "../hooks/useDiaryEntries";
import type { DetailLink, TripStage } from "../types";
import { formatStageDate, timezoneLabel } from "../utils/dates";
import { ActivityList } from "./ActivityList";

type DayPanelProps = {
  stage: TripStage;
  onClose?: () => void;
  isMobile?: boolean;
};

function DetailLinkButton({ link }: { link: DetailLink }) {
  const icon =
    link.type === "instagram" ? "📷" : link.type === "photos" ? "🖼️" : "🔗";

  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
    >
      <span aria-hidden>{icon}</span>
      {link.label}
    </a>
  );
}

export function DayPanel({ stage, onClose, isMobile }: DayPanelProps) {
  const stageLabel = getStageLabel(stage);
  const formattedDate = formatStageDate(stage);
  const { entries: allDiaryEntries } = useDiaryEntries();
  const diaryEntries = entriesForStage(allDiaryEntries, stage);
  const showDiary = Boolean(GOOGLE_FORM_URL) || diaryEntries.length > 0;

  return (
    <article
      className={
        isMobile
          ? "relative z-10 flex h-full flex-col overflow-hidden rounded-t-2xl bg-white"
          : "flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl"
      }
    >
      <div className="flex items-start justify-between gap-3 border-b border-stone-100 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
            {stageLabel}
            {formattedDate && (
              <span className="font-normal text-stone-500">
                {" "}
                · {formattedDate}
              </span>
            )}
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold text-stone-900">
            {stage.title}
          </h2>
          {stage.location && (
            <p className="mt-0.5 text-sm text-stone-500">{stage.location}</p>
          )}
        </div>
        <div className="flex shrink-0 items-start gap-2">
          {stage.detailLinks.map((link) => (
            <DetailLinkButton key={link.href} link={link} />
          ))}
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              aria-label="Close panel"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">
        <p className="text-sm leading-relaxed text-stone-600">
          {stage.summary}
        </p>

        {stage.activities.length > 0 && (
          <section className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Activities
            </h3>
            {stage.localTimezone && (
              <p className="mt-1 text-xs text-stone-400">
                Times in {timezoneLabel(stage.localTimezone)} (local)
              </p>
            )}
            <div className="mt-3">
              <ActivityList activities={stage.activities} />
            </div>
          </section>
        )}

        {showDiary && (
          <section className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Travel Log
            </h3>
            {diaryEntries.length > 0 && (
              <ul className="mt-4 space-y-4">
                {diaryEntries.map((entry) => (
                  <li key={`${entry.date}-${entry.timestamp.toISOString()}`}>
                    <p className="text-xs font-medium tabular-nums text-amber-800">
                      {format(parseISO(entry.date), "MMMM d, yyyy")}
                      {" · "}
                      {format(entry.timestamp, "h:mm a")}
                    </p>
                    {entry.email && (
                      <p className="mt-0.5 text-xs text-stone-400">
                        {entry.email}
                      </p>
                    )}
                    <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-stone-700">
                      {entry.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
            {GOOGLE_FORM_URL && (
              <div className={diaryEntries.length > 0 ? "mt-4" : "mt-3"}>
                <DetailLinkButton
                  link={{
                    label: "Add new entry",
                    href: GOOGLE_FORM_URL,
                    type: "diary",
                  }}
                />
              </div>
            )}
          </section>
        )}
      </div>
    </article>
  );
}
