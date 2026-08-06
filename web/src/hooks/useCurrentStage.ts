import { formatInTimeZone } from "date-fns-tz";
import { TRIP_END, TRIP_START, TRIP_TIMEZONE } from "../config";
import { tripStages } from "../data/tripStages";
import type { StageStatus, TripStage } from "../types";

function todayInTripTimezone(): string {
  return formatInTimeZone(new Date(), TRIP_TIMEZONE, "yyyy-MM-dd");
}

export function getCurrentStageId(): string {
  const today = todayInTripTimezone();

  if (today < TRIP_START) return "pre-trip";
  if (today > TRIP_END) return "post-trip";

  const match = tripStages.find(
    (s) => s.kind === "day" && s.date === today,
  );
  return match?.id ?? "pre-trip";
}

export function getStageStatus(
  stage: TripStage,
  currentStageId: string,
): StageStatus {
  const currentIndex = tripStages.findIndex((s) => s.id === currentStageId);
  const stageIndex = tripStages.findIndex((s) => s.id === stage.id);

  if (stageIndex < currentIndex) return "past";
  if (stageIndex === currentIndex) return "current";
  return "future";
}

/** Status of the connector line leading *to* `destinationStage`. */
export function getConnectorStatus(
  destinationStage: TripStage,
  currentStageId: string,
): StageStatus {
  return getStageStatus(destinationStage, currentStageId);
}

export function useCurrentStageId(): string {
  return getCurrentStageId();
}
