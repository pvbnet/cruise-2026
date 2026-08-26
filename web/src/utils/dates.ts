import { format, parseISO } from "date-fns";
import type { TripStage } from "../types";

export function formatStageDate(stage: TripStage): string | null {
  if (!stage.date) return null;
  return format(parseISO(stage.date), "MMMM d, yyyy");
}

export function formatShortDate(stage: TripStage): string | null {
  if (!stage.date) return null;
  return format(parseISO(stage.date), "EEE MMM d");
}

export function timezoneLabel(tz: string): string {
  const labels: Record<string, string> = {
    "America/Los_Angeles": "Pacific Time",
    "America/Chicago": "Central Time",
    "Europe/Athens": "Eastern European Time",
    "Europe/Istanbul": "Turkey Time",
    "Europe/Amsterdam": "Central European Time",
  };
  return labels[tz] ?? tz;
}
