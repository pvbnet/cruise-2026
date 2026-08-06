import type { RefObject } from "react";
import { getStageLabel } from "../data/tripStages";
import type { StageStatus, TripStage } from "../types";
import { formatShortDate } from "../utils/dates";

type TimelineNodeProps = {
  stage: TripStage;
  status: StageStatus;
  connectorStatus?: StageStatus;
  isSelected: boolean;
  isLast: boolean;
  onSelect: (id: string) => void;
  nodeRef?: RefObject<HTMLLIElement | null>;
};

export function TimelineNode({
  stage,
  status,
  connectorStatus,
  isSelected,
  isLast,
  onSelect,
  nodeRef,
}: TimelineNodeProps) {
  const stageLabel = getStageLabel(stage);
  const shortDate = formatShortDate(stage);

  const lineClass =
    connectorStatus === "future"
      ? "bg-stone-200 w-px"
      : "bg-stone-500 w-px";

  const circleClass = (() => {
    const base =
      "relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2";

    if (status === "current") {
      return `${base} border-amber-500 bg-amber-500 shadow-lg shadow-amber-400/50 ring-4 ring-amber-400/30 animate-pulse`;
    }
    if (isSelected) {
      return `${base} border-amber-600 bg-amber-600`;
    }
    if (status === "past") {
      return `${base} border-stone-500 bg-stone-500`;
    }
    return `${base} border-stone-300 bg-white hover:border-stone-400`;
  })();

  return (
    <li ref={nodeRef} className="relative flex gap-4 pb-8 last:pb-0">
      {!isLast && (
        <div
          className={`absolute left-[9px] top-5 h-[calc(100%-4px)] ${lineClass}`}
          aria-hidden
        />
      )}

      <button
        type="button"
        className={circleClass}
        onClick={() => onSelect(stage.id)}
        aria-current={status === "current" ? "step" : undefined}
        aria-label={`${stageLabel}${shortDate ? `, ${shortDate}` : ""}: ${stage.title}`}
      >
        {status === "current" && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
        {isSelected && status !== "current" && (
          <span className="h-2 w-2 rounded-full bg-white" />
        )}
      </button>

      <button
        type="button"
        className="min-w-0 flex-1 pt-0.5 text-left"
        onClick={() => onSelect(stage.id)}
      >
        <p
          className={`text-sm font-semibold ${
            status === "current"
              ? "text-amber-800"
              : isSelected
                ? "text-stone-900"
                : "text-stone-700"
          }`}
        >
          {stageLabel}
          {shortDate && (
            <span className="font-normal text-stone-500"> · {shortDate}</span>
          )}
        </p>
        <p
          className={`mt-0.5 text-sm ${
            status === "current" ? "text-stone-700" : "text-stone-500"
          }`}
        >
          {stage.location ?? stage.title}
        </p>
        {status === "current" && (
          <span className="mt-1 inline-block rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
            Today
          </span>
        )}
      </button>
    </li>
  );
}
