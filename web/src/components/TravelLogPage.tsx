import { format, parseISO } from "date-fns";
import { GOOGLE_FORM_URL } from "../config";
import { useDiaryEntries } from "../hooks/useDiaryEntries";

type TravelLogPageProps = {
  onBack: () => void;
};

export function TravelLogPage({ onBack }: TravelLogPageProps) {
  const { entries, loading, error } = useDiaryEntries();

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-amber-700 underline decoration-amber-300 underline-offset-2 hover:text-amber-900"
      >
        Back to itinerary
      </button>
      <h2 className="mt-3 font-serif text-xl font-bold text-stone-900 sm:text-2xl">
        Travel Log
      </h2>

      {loading && (
        <p className="mt-6 text-sm text-stone-500">Loading entries…</p>
      )}

      {!loading && error && (
        <p className="mt-6 text-sm text-red-700">{error}</p>
      )}

      {!loading && !error && entries.length === 0 && (
        <p className="mt-6 text-sm text-stone-500">No travel log entries yet.</p>
      )}

      {!loading && !error && entries.length > 0 && (
        <ul className="mt-6 space-y-6">
          {entries.map((entry) => (
            <li key={`${entry.date}-${entry.timestamp.toISOString()}`}>
              <p className="text-xs font-medium tabular-nums text-amber-800">
                {format(parseISO(entry.date), "MMMM d, yyyy")}
                {" · "}
                {format(entry.timestamp, "h:mm a")}
              </p>
              {entry.email && (
                <p className="mt-0.5 text-xs text-stone-400">{entry.email}</p>
              )}
              <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-stone-700">
                {entry.text}
              </p>
            </li>
          ))}
        </ul>
      )}

      {GOOGLE_FORM_URL && (
        <div className="mt-8">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-stone-700 shadow-sm transition hover:border-amber-300 hover:bg-amber-50 hover:text-amber-900"
          >
            <span aria-hidden>🔗</span>
            Add new entry
          </a>
        </div>
      )}
    </main>
  );
}
