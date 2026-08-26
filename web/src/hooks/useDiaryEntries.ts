import { useEffect, useState } from "react";
import { format, isValid, parse } from "date-fns";
import Papa from "papaparse";
import {
  GOOGLE_DIARY_CSV_URL,
  TRIP_END,
  TRIP_START,
} from "../config";
import type { DiaryEntry, TripStage } from "../types";

const TIMESTAMP_FORMATS = [
  "M/d/yyyy H:mm:ss",
  "M/d/yyyy HH:mm:ss",
  "M/d/yyyy h:mm:ss a",
  "yyyy-MM-dd'T'HH:mm:ss",
  "yyyy-MM-dd HH:mm:ss",
  "yyyy-MM-dd'T'HH:mm:ss.SSSxxx",
];

const DATE_FORMATS = ["yyyy-MM-dd", "M/d/yyyy", "d/M/yyyy"];

function cell(
  row: Record<string, string>,
  names: string[],
): string {
  const keys = Object.keys(row);
  for (const name of names) {
    const key = keys.find(
      (k) => k.trim().toLowerCase() === name.toLowerCase(),
    );
    if (key && row[key]?.trim()) return row[key].trim();
  }
  return "";
}

function parseWithFormats(value: string, formats: string[]): Date | null {
  for (const fmt of formats) {
    const parsed = parse(value, fmt, new Date());
    if (isValid(parsed)) return parsed;
  }
  const native = new Date(value);
  return isValid(native) ? native : null;
}

function toDateString(value: string, fallback: Date): string {
  const parsed = parseWithFormats(value, DATE_FORMATS);
  if (parsed) return format(parsed, "yyyy-MM-dd");
  return format(fallback, "yyyy-MM-dd");
}

function parseRow(row: Record<string, string>): DiaryEntry | null {
  const text = cell(row, [
    "Log entry",
    "Entry",
    "Diary",
    "Diary entry",
    "Text",
  ]);
  if (!text) return null;

  const timestampRaw = cell(row, ["Timestamp"]);
  const timestamp =
    parseWithFormats(timestampRaw, TIMESTAMP_FORMATS) ?? new Date();

  const dateRaw = cell(row, ["Date"]);
  const date = toDateString(dateRaw, timestamp);
  const email = cell(row, ["Email", "Email address", "E-mail"]);

  return { timestamp, date, text, email: email || undefined };
}

export function entriesForStage(
  entries: DiaryEntry[],
  stage: TripStage,
): DiaryEntry[] {
  if (stage.kind === "pre") {
    return entries.filter((entry) => entry.date < TRIP_START);
  }
  if (stage.kind === "post") {
    return entries.filter((entry) => entry.date > TRIP_END);
  }
  if (!stage.date) return [];
  return entries.filter((entry) => entry.date === stage.date);
}

export function useDiaryEntries(): {
  entries: DiaryEntry[];
  loading: boolean;
  error: string | null;
} {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(Boolean(GOOGLE_DIARY_CSV_URL));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!GOOGLE_DIARY_CSV_URL) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    fetch(GOOGLE_DIARY_CSV_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Diary sheet returned ${response.status}`);
        }
        return response.text();
      })
      .then((csv) => {
        const parsed = Papa.parse<Record<string, string>>(csv, {
          header: true,
          skipEmptyLines: true,
        });
        const rows = (parsed.data ?? [])
          .map(parseRow)
          .filter((entry): entry is DiaryEntry => entry !== null)
          .sort((a, b) => {
            const byDate = a.date.localeCompare(b.date);
            if (byDate !== 0) return byDate;
            return a.timestamp.getTime() - b.timestamp.getTime();
          });
        if (!cancelled) {
          setEntries(rows);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load diary");
          setEntries([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { entries, loading, error };
}
