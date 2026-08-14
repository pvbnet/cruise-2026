import { useEffect, useRef } from "react";
import { tripStages } from "../data/tripStages";
import { getStageStatus, getConnectorStatus } from "../hooks/useCurrentStage";
import type { TripStage } from "../types";
import { TimelineNode } from "./TimelineNode";

type TimelineProps = {
  currentStageId: string;
  selectedStageId: string;
  onSelect: (id: string) => void;
};

export function Timeline({
  currentStageId,
  selectedStageId,
  onSelect,
}: TimelineProps) {
  const currentNodeRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const node = currentNodeRef.current;
    if (!node) return;

    const scroller = node.closest("[data-timeline-scroll]");
    if (!(scroller instanceof HTMLElement)) return;
    if (scroller.scrollHeight <= scroller.clientHeight) return;

    const top =
      node.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop -
      scroller.clientHeight / 2 +
      node.clientHeight / 2;

    scroller.scrollTo({ top, behavior: "smooth" });
  }, [currentStageId]);

  return (
    <nav aria-label="Trip timeline">
      <ol className="relative">
        {tripStages.map((stage: TripStage, index: number) => {
          const nextStage = tripStages[index + 1];
          return (
          <TimelineNode
            key={stage.id}
            stage={stage}
            status={getStageStatus(stage, currentStageId)}
            connectorStatus={
              nextStage
                ? getConnectorStatus(nextStage, currentStageId)
                : undefined
            }
            isSelected={selectedStageId === stage.id}
            isLast={index === tripStages.length - 1}
            onSelect={onSelect}
            nodeRef={
              stage.id === currentStageId ? currentNodeRef : undefined
            }
          />
          );
        })}
      </ol>
    </nav>
  );
}
